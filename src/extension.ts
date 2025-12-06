// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import transverter, { OPTIONS } from "./transverter";

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

    // Use the console to output diagnostic information (console.log) and errors (console.error)
    // This line of code will only be executed once when your extension is activated
    console.log('Congratulations, your extension "ojbk" is now active!');

    // 去首尾空白
    context.subscriptions.push(vscode.commands.registerTextEditorCommand('ojbk.trim', (editor, edit) => {
        let selection: vscode.Range = editor.selection;
        if (selection.isEmpty) {
            selection = new vscode.Range(
                new vscode.Position(0, 0),
                new vscode.Position(editor.document.lineCount + 1, 0)
            );
        }

        const text = editor.document.getText(selection);
        const newText = text.replace(/^[　 ]*/g, '').replace(/(?<=\r\n)[　 ]*/g, '')
            .replace(/[　 ]*$/g, '').replace(/[　 ]*(?=\r\n)/g, '');
        edit.replace(selection, newText);
    }));

    // 去大片空行
    context.subscriptions.push(vscode.commands.registerTextEditorCommand('ojbk.reduce_line_height', (editor, edit) => {
        let selection: vscode.Range = editor.selection;
        if (selection.isEmpty) {
            selection = new vscode.Range(
                new vscode.Position(0, 0),
                new vscode.Position(editor.document.lineCount + 1, 0)
            );
        }
        const text = editor.document.getText(selection);
        const newText = text.replace(/(\r\n){2,}/g, '\r\n\r\n');
        edit.replace(selection, newText);
    }));

    // 单倍行距
    context.subscriptions.push(vscode.commands.registerTextEditorCommand('ojbk.fix_line_height1', (editor, edit) => {
        let selection: vscode.Range = editor.selection;
        if (selection.isEmpty) {
            selection = new vscode.Range(
                new vscode.Position(0, 0),
                new vscode.Position(editor.document.lineCount + 1, 0)
            );
        }
        const text = editor.document.getText(selection);
        const newText = text.replace(/(\r\n){2}/g, '\r\n');
        edit.replace(selection, newText);
    }));

    // 双倍行距
    context.subscriptions.push(vscode.commands.registerTextEditorCommand('ojbk.fix_line_height2', (editor, edit) => {
        let selection: vscode.Range = editor.selection;
        if (selection.isEmpty) {
            selection = new vscode.Range(
                new vscode.Position(0, 0),
                new vscode.Position(editor.document.lineCount + 1, 0)
            );
        }
        const text = editor.document.getText(selection);
        const newText = text.replace(/(\r\n){1}/g, '\r\n\r\n');
        edit.replace(selection, newText);
    }));

    // 整理段落换行
    context.subscriptions.push(vscode.commands.registerTextEditorCommand('ojbk.format_paragraph', (editor, edit) => {
        let selection: vscode.Range = editor.selection;
        if (selection.isEmpty) {
            selection = new vscode.Range(
                new vscode.Position(0, 0),
                new vscode.Position(editor.document.lineCount + 1, 0)
            );
        }
        const text = editor.document.getText(selection);
        const newText = text.replace(/\r\n(?!\r\n)/g, '');
        edit.replace(selection, newText);
    }));

    // 繁体转简体
    context.subscriptions.push(vscode.commands.registerTextEditorCommand('ojbk.translator', (editor, edit) => {
        let selection: vscode.Range = editor.selection;
        if (selection.isEmpty) {
            selection = new vscode.Range(
                new vscode.Position(0, 0),
                new vscode.Position(editor.document.lineCount + 1, 0)
            );
        }
        const text = editor.document.getText(selection);
        edit.replace(selection, transverter(text, { type: "simplified", language: "" }));
    }));
}

// This method is called when your extension is deactivated
export function deactivate() { }
