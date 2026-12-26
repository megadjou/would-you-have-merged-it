using System.Linq;
class U{public string? Name;public bool Active;}
class P{
 static async void Save(){await Task.Delay(1);throw new Exception("disk full");}
 static async Task Main(string[] a){
  var u=new U();Console.WriteLine("Hello "+u.Name+"!");
  var users=new List<U>{new U{Active=true},new U{Active=true}};var active=users.Where(x=>x.Active);users.Clear();Console.WriteLine("deferred count "+active.Count());
  try{try{throw new InvalidOperationException("x");}catch(Exception){throw;}}catch(Exception e){Console.WriteLine("rethrow keeps "+e.GetType().Name);}
  if(a.Length>0){try{Save();}catch(Exception){Console.WriteLine("caught");}await Task.Delay(200);Console.WriteLine("still alive");}
 }}
