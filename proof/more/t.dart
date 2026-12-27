Future<void> save() async{throw 'disk full';}
void main() async{
 print('date ${DateTime(2026,2,31)}');try{int.parse('12a');}catch(e){print('parse ${e.runtimeType}');}
 final a=['tea'];final b=a;b.add('gift');print('alias ${a.length}');
 [1,2].forEach((x) async{await Future.delayed(Duration(milliseconds:5));print('sent $x');});print('all sent');await Future.delayed(Duration(milliseconds:30));
 String? n;n??='Guest';print(n);print([0,...a,if(a.length>5) 'x']);
 try{save();}catch(e){print('caught');}
 await Future.delayed(Duration(milliseconds:10));print('still here');}
