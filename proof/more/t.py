a=int('1000');b=int('1000');print('is',a is b,int('5') is int('5'))
print('round',round(2.5),round(3.5))
import datetime,time
def log(at=datetime.datetime.now()):return at
x=log();time.sleep(.01);print('default time same',x==log())
def loop():
    n=0
    while n<3:
        try:n+=1;raise KeyboardInterrupt
        except:pass
    return n
print('ctrl-c ignored',loop())
g=[[0]*3]*3;g[0][0]=1;print('board',g)
def lim(n=None):return n or 10
print('or',lim(0))
r=(i for i in[1,2,3]);print('gen',sum(r),len(list(r)))
print('strip','text.txt'.strip('.txt'),'report.txt'.removesuffix('.txt'))
n=['b','a'];n=n.sort();print('sort',n)
a,b=1,2;a,b=b,a;print(a,b,18<=30<65,{**{'x':1,'y':1},**{'y':2}},int(' 42\n'),not[])
import tempfile,os
p=tempfile.mktemp();open(p,'w').write('hi')
def rd():
    global f
    with open(p) as f:return f.read()
print(rd(),f.closed)
