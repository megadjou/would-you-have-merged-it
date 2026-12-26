import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
int calls=0;final c=Completer<String>();
class P extends StatefulWidget{const P({super.key});@override State<P> createState()=>_P();}
class _P extends State<P>{String n='';@override void initState(){super.initState();load();}
 Future<void> load() async{final x=await c.future;setState(()=>n=x);} @override Widget build(BuildContext x)=>Text(n);}
class F extends StatefulWidget{const F({super.key});@override State<F> createState()=>FS();}
class FS extends State<F>{@override Widget build(BuildContext x){final t=TextEditingController(text:'Hello');
 return Material(child:Column(children:[FutureBuilder(future:Future((){calls++;return 1;}),builder:(a,s)=>const SizedBox()),TextField(controller:t)]));}}
void main(){
 testWidgets('setState after dispose',(t) async{Object? err;await runZonedGuarded(() async{await t.pumpWidget(const MaterialApp(home:P()));await t.pumpWidget(const MaterialApp(home:SizedBox()));c.complete('x');await t.pump();},(e,s){err=e;});
  err??=t.takeException();print('RESULT dispose: ${err.toString().split('\n').first}');});
 testWidgets('builds',(t) async{await t.pumpWidget(const MaterialApp(home:F()));await t.pump(const Duration(milliseconds:1));await t.enterText(find.byType(TextField),'typed');
  for(var i=0;i<3;i++){t.state<FS>(find.byType(F)).setState((){});await t.pump(const Duration(milliseconds:1));}
  print('RESULT requests after 3 redraws: $calls');print('RESULT text now: ${t.widget<TextField>(find.byType(TextField)).controller!.text}');});
}
