class Paint{String c='';int w=0;}
void main(){final p=Paint()..c='red'..w=3;print('cascade ${p.runtimeType} ${p.c} ${p.w}');late final int x;x=5;print('late $x');print('text ' 'joined');}
