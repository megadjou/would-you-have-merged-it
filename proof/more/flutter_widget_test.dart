import 'dart:async';import 'package:flutter/material.dart';import 'package:flutter_test/flutter_test.dart';
class Ct extends StatelessWidget{Ct({super.key});int n=0;@override Widget build(c)=>TextButton(onPressed:()=>n++,child:Text('$n'));}
class St extends StatefulWidget{const St({super.key});@override State<St> createState()=>_St();}class _St extends State<St>{int n=0;@override Widget build(c)=>TextButton(onPressed:(){n++;setState((){});},child:Text('$n'));}
class An extends StatefulWidget{const An({super.key});@override State<An> createState()=>_An();}class _An extends State<An> with SingleTickerProviderStateMixin{late final c=AnimationController(vsync:this,duration:const Duration(seconds:1));@override void initState(){super.initState();c.repeat();}@override Widget build(x)=>const SizedBox();}
Widget w(Widget c)=>MaterialApp(home:Scaffold(body:c));
String f(Object? e)=>e==null?'none':e.toString().split('\n').first;
void main(){
 testWidgets('a',(t) async{await t.pumpWidget(w(Column(children:[ListView(children:const[Text('a')])])));print('RESULT list in column: ${f(t.takeException())}');});
 testWidgets('b',(t) async{await t.pumpWidget(w(Row(children:[const Icon(Icons.add),Text('long '*100)])));print('RESULT long text in row: ${f(t.takeException())}');});
 testWidgets('b2',(t) async{await t.pumpWidget(w(Row(children:[const Icon(Icons.add),Expanded(child:Text('long '*100))])));print('RESULT with Expanded: ${f(t.takeException())}');});
 testWidgets('c',(t) async{await t.pumpWidget(w(Ct()));await t.tap(find.byType(TextButton));await t.pump();print('RESULT stateless shows: ${find.text('0').evaluate().length==1?'0':'1'}');});
 testWidgets('d',(t) async{await t.pumpWidget(w(const St()));await t.tap(find.byType(TextButton));await t.pump();print('RESULT empty setState shows 1: ${find.text('1').evaluate().length==1}');});
 testWidgets('e',(t) async{await t.pumpWidget(w(const An()));await t.pumpWidget(w(const SizedBox()));print('RESULT no dispose: ${f(t.takeException())}');});
}
