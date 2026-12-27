using System.Globalization;
int done=1,total=4;double percent=done/total*100;Console.WriteLine("percent "+percent);
var acts=new List<Func<int>>();for(int i=0;i<3;i++)acts.Add(()=>i);Console.WriteLine("closure "+string.Join(",",acts.Select(a=>a())));
var name="a b";name.Replace(" ","");Console.WriteLine("replace '"+name+"'");
var d=new Dictionary<string,int>();try{var x=d["tea"];}catch(Exception e){Console.WriteLine("dict "+e.GetType().Name);}
Console.WriteLine("round "+Math.Round(2.5)+" "+Math.Round(3.5));
var l=new List<int>{1,2,3};try{foreach(var x in l)if(x==1)l.Remove(x);}catch(Exception e){Console.WriteLine("foreach "+e.GetType().Name);}
try{new List<int>().First();}catch(Exception e){Console.WriteLine("first "+e.GetType().Name);}
CultureInfo.CurrentCulture=new CultureInfo("de-DE");Console.WriteLine("parse "+double.Parse("1.5"));
List<int>? n=null;Console.WriteLine("pattern "+(n is {Count:>0}));n??=new();n.Add(1);Console.WriteLine("??= "+n.Count);
Console.WriteLine("string == "+(new string("abc")==new string(new[]{'a','b','c'})));
foreach(var(k,v)in new Dictionary<string,int>{["tea"]=2})Console.WriteLine(k+v);
void F(){using var r=new R();Console.WriteLine("work");}F();
class R:IDisposable{public void Dispose()=>Console.WriteLine("closed");}
