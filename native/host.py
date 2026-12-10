import tkinter as tk
from tkinter import ttk
import sys,json,threading,queue,time
root=tk.Tk();root.withdraw(); windows={};active=None;seq=0;requests=queue.Queue();testing='--self-test' in sys.argv;tested=False

def reader():
    for line in sys.stdin:
        try: requests.put(json.loads(line))
        except ValueError: pass
    requests.put(None)
threading.Thread(target=reader,daemon=True).start()

def emit(w,id,typ,value=None):
    if not w['sync'] and len(w['events'])<256:w['events'].append(dict(id=id,type=typ,value=value))
def create(w,row,parent):
    id,kind,text,val,enabled,lo,hi,opts,style,pid=row; s=dict(style or []);v=None
    cb=lambda value:emit(w,id,'change',value)
    if kind=='panel' and s.get('overflow')=='auto':
        el=ttk.Frame(parent);cv=tk.Canvas(el,highlightthickness=0);bar=ttk.Scrollbar(el,orient='vertical',command=cv.yview);cv.configure(yscrollcommand=bar.set);bar.pack(side='right',fill='y');cv.pack(side='left',fill='both',expand=True);inner=ttk.Frame(cv);item=cv.create_window((0,0),window=inner,anchor='nw');inner.bind('<Configure>',lambda e:cv.configure(scrollregion=cv.bbox('all')));cv.bind('<Configure>',lambda e:cv.itemconfigure(item,width=e.width));return el,inner,None
    if kind in ('panel','menu'):el=ttk.LabelFrame(parent,text=text) if kind=='menu' else ttk.Frame(parent)
    elif kind=='label':el=ttk.Label(parent,text=text)
    elif kind=='button':el=ttk.Button(parent,text=text,command=lambda:emit(w,id,'click'))
    elif kind=='checkbox':v=tk.BooleanVar(value=bool(val));el=ttk.Checkbutton(parent,text=text,variable=v,command=lambda:cb(v.get()))
    elif kind in ('input','password','number','select','list'):
        v=tk.StringVar(value=str(val));el=ttk.Combobox(parent,textvariable=v,values=opts or [],state='readonly') if kind in ('select','list') else ttk.Entry(parent,textvariable=v,show='*' if kind=='password' else '');v.trace_add('write',lambda *_:cb(v.get()))
    elif kind=='textarea':
        el=tk.Text(parent,height=4,width=24);el.insert('1.0',str(val));el.bind('<KeyRelease>',lambda e:cb(el.get('1.0','end-1c')))
    elif kind=='slider':v=tk.DoubleVar(value=float(val or 0));el=ttk.Scale(parent,from_=lo,to=hi,variable=v,command=lambda x:cb(float(x)))
    elif kind=='progress':el=ttk.Progressbar(parent,maximum=hi or 100,value=val or 0)
    elif kind=='separator':el=ttk.Separator(parent)
    elif kind=='spacer':el=ttk.Frame(parent)
    else:raise ValueError('Unsupported native control: '+kind)
    return el,el,v

def render(w,rows,style):
    global tested
    w['sync']=True
    try:
        live={r[0] for r in rows}; structure=[(r[0],r[1],r[9],r[8]) for r in rows]
        if structure!=w['structure']:
            for child in w['body'].winfo_children():child.destroy()
            w['controls'].clear();w['structure']=structure
            styles={None:dict(style or [])}
            for r in rows:
                id,kind,text,val,enabled,lo,hi,opts,st,pid=r;s=dict(st or []);parent=w['body'] if pid is None else w['controls'][pid][1];el,inner,v=create(w,r,parent);w['controls'][id]=(el,inner,v);styles[id]=s
                if s.get('position')=='absolute':el.place(x=s.get('left',0),y=s.get('top',0),width=s.get('width'),height=s.get('height'))
                else:
                    row=styles.get(pid,{}).get('direction')=='row';gap=styles.get(pid,{}).get('gap',4);gap=gap if isinstance(gap,(int,float)) else 4;el.pack(side='left' if row else 'top',fill='both' if kind in ('panel','spacer') or s.get('flex') else 'x',expand=bool(s.get('flex')),padx=gap/2,pady=gap/2)
        for r in rows:
            id,kind,text,val,enabled,lo,hi,opts,st,pid=r;el,inner,v=w['controls'][id]
            if kind in ('label','button','checkbox','menu'):el.configure(text=text)
            if hasattr(el,'state'):el.state(['!disabled' if enabled else 'disabled'])
            if kind in ('select','list'):el.configure(values=opts or [])
            if v is not None and el.focus_get()!=el and str(v.get())!=str(val):v.set(val)
            if kind=='progress':el.configure(value=val or 0,maximum=hi or 100)
            if kind=='textarea' and el.focus_get()!=el and el.get('1.0','end-1c')!=str(val):el.delete('1.0','end');el.insert('1.0',str(val))
    finally:w['sync']=False
    if testing and not tested:
        tested=True
        for r in rows:
            if r[1]=='button':root.after(60,w['controls'][r[0]][0].invoke);break

def dispatch(op,a):
    global active,seq
    if op=='ui':
        seq+=1;active=seq;top=tk.Toplevel(root);top.title(str(a[0]));top.geometry(f'{int(a[1])}x{int(a[2])}');body=ttk.Frame(top,padding=8);body.pack(fill='both',expand=True);w=dict(top=top,body=body,controls={},structure=None,events=[],sync=False,closed=False);windows[seq]=w
        def close():w['closed']=True;top.withdraw()
        top.protocol('WM_DELETE_WINDOW',close);return seq
    if op in ('showWindow','hideWindow','closeWindow','resetViewport'):
        w=windows[a[0]]
        if op=='showWindow':active=a[0];w['top'].deiconify()
        elif op=='hideWindow':w['top'].withdraw()
        elif op=='closeWindow':w['top'].destroy();del windows[a[0]];active=next(reversed(windows),None)
        else:w['structure']=None;w['events'].clear()
        return None
    if op=='controls':
        w=windows[active]
        if w['closed']:raise RuntimeError('Window closed by user')
        render(w,a[0],a[1]);return None
    if op=='frame':
        w=windows[active];events=w['events'][:];w['events'].clear();return dict(dt=1/60,keys=[],mouse=[0,0,False],events=events)
    raise ValueError('Unsupported native operation: '+op)

def pump():
    for _ in range(32):
        try:r=requests.get_nowait()
        except queue.Empty:break
        if r is None:root.destroy();return
        try:result=dict(id=r['id'],value=dispatch(r['op'],r['args']))
        except Exception as e:result=dict(id=r['id'],error=str(e))
        print(json.dumps(result),flush=True)
    root.after(16,pump)
root.after(0,pump);root.mainloop()
