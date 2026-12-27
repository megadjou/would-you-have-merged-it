import Foundation
class Cart{var items:[String]=["tea"]}
let c=Cart();let copy=c;copy.items.append("gift");print("class copy",c.items.count)
let done=1,total=4;print("percent",Double(done/total)*100)
print("defaults",UserDefaults(suiteName:"x.test.none")!.integer(forKey:"size"))
print("try?",(try? Data([1]).write(to:URL(fileURLWithPath:"/nope/x"))) as Any)
print("emoji","👨‍👩‍👧".count);let n:String?="a";if let n{print("iflet",n)}
switch 1{case 1:print("one");case 2:print("two");default:print("other")}
print(["1","x","3"].compactMap{Int($0)},[Int]().first ?? 0)
let a=CommandLine.arguments
if a.count>1{switch a[1]{case "unwrap":_=Int("12a")!;case "idx":let p=[Int]();_=p[0];case "range":let p=[1];for i in 0...p.count{_=p[i]};case "pages":let p=Int("0")!;for _ in 1...p{};case "sync":DispatchQueue.main.sync{};default:break};print("survived")}
