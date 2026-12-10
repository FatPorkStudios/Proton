const vscode = require('vscode');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
async function activate(context){
 const tools=await import(pathToFileURL(path.join(__dirname,'runtime','quark.mjs')).href);
 const collection=vscode.languages.createDiagnosticCollection('proton');
 function update(doc){if(doc.languageId!=='proton')return;try{collection.set(doc.uri,tools.analyze(doc.getText()).map(d=>{const line=Math.max(0,Math.min(doc.lineCount-1,d.line-1));const col=Math.max(0,Math.min(doc.lineAt(line).text.length,d.column-1));return new vscode.Diagnostic(new vscode.Range(line,col,line,Math.min(col+1,doc.lineAt(line).text.length)),d.message,d.severity==='error'?vscode.DiagnosticSeverity.Error:vscode.DiagnosticSeverity.Warning)}))}catch(e){collection.set(doc.uri,[new vscode.Diagnostic(new vscode.Range(0,0,0,0),String(e.message),vscode.DiagnosticSeverity.Warning)])}}
 context.subscriptions.push(collection,vscode.workspace.onDidOpenTextDocument(update),vscode.workspace.onDidChangeTextDocument(e=>update(e.document)),vscode.workspace.onDidCloseTextDocument(d=>collection.delete(d.uri)),vscode.languages.registerCompletionItemProvider('proton',{provideCompletionItems(doc,pos){let prefix=doc.lineAt(pos.line).text.slice(0,pos.character).match(/[a-zA-Z_]\w*$/)?.[0]||'';return tools.suggestions(doc.getText(),prefix).map(x=>new vscode.CompletionItem(x))}}),vscode.languages.registerDocumentFormattingEditProvider('proton',{provideDocumentFormattingEdits(doc){try{let text=doc.getText(),formatted=tools.format(text);return text===formatted?[]:[vscode.TextEdit.replace(new vscode.Range(doc.positionAt(0),doc.positionAt(text.length)),formatted)]}catch{return []}}}));
 context.subscriptions.push(vscode.languages.registerDefinitionProvider('proton',{provideDefinition(doc,pos){let d=tools.definition(doc.getText(),pos.line,pos.character);return d?new vscode.Location(doc.uri,new vscode.Range(d.line,d.character,d.line,d.character+d.length)):undefined}}),vscode.languages.registerHoverProvider('proton',{provideHover(doc,pos){let h=tools.hover(doc.getText(),pos.line,pos.character);return h?new vscode.Hover(h):undefined}}));
 vscode.workspace.textDocuments.forEach(update);
}
module.exports={activate};
