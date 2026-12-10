"""Local development room relay. Requires websockets >= 14. Not a public service."""
import asyncio,json,re,secrets
from websockets.asyncio.server import serve
from websockets.exceptions import ConnectionClosed
rooms={}
async def handler(ws):
    room=None
    ident=secrets.token_hex(8)
    try:
        request=json.loads(await asyncio.wait_for(ws.recv(),10))
        if not isinstance(request,dict) or request.get('type')!='join' or not isinstance(request.get('room'),str) or not re.fullmatch(r'[A-Za-z0-9_-]{1,48}',request['room']):
            await ws.close(1008,'Invalid room');return
        room=request['room']
        if len(rooms)>=100 and room not in rooms: await ws.close(1013);return
        members=rooms.setdefault(room,{})
        if len(members)>=32: await ws.close(1013);return
        members[ws]=ident
        await ws.send(json.dumps({'type':'joined','id':ident}))
        async for raw in ws:
            msg=json.loads(raw)
            if not isinstance(msg,dict) or msg.get('type')!='message': continue
            packet=json.dumps({'type':'message','sender':ident,'data':msg.get('data')})
            await asyncio.gather(*(peer.send(packet) for peer in list(members) if peer is not ws),return_exceptions=True)
    except (ConnectionClosed,ValueError,TypeError,TimeoutError): pass
    finally:
        if room in rooms:
            rooms[room].pop(ws,None)
            if not rooms[room]: rooms.pop(room,None)
async def main():
    async with serve(handler,'127.0.0.1',8765,max_size=16384,max_queue=16):
        print('Photon local relay: ws://127.0.0.1:8765',flush=True)
        await asyncio.Future()
if __name__=='__main__': asyncio.run(main())
