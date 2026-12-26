import Foundation
struct Cart{var items:[String]}
let cart=Cart(items:["tea"]); var copy=cart; copy.items.append("gift"); print("struct",cart.items.count,copy.items.count)
let f=DateFormatter(); f.locale=Locale(identifier:"en_US"); f.dateFormat="YYYY-MM-dd"; let g=DateFormatter(); g.dateFormat="yyyy-MM-dd"
for d in ["2026-12-27","2026-12-31","2026-06-01"]{print("YYYY",d,"->",f.string(from:g.date(from:d)!))}
let lock=NSLock(); var log=[String](); func add(){lock.lock(); defer{log.append("unlock"); lock.unlock()}; log.append("work")}; add(); print("defer",log)
class Scr{var t:Timer?; func start(){t=Timer.scheduledTimer(withTimeInterval:1,repeats:true){_ in self.r()}}; func r(){}; deinit{print("freed")}}
class Scr2:Scr{override func start(){t=Timer.scheduledTimer(withTimeInterval:1,repeats:true){[weak self] _ in self?.r()}}}
do{let s=Scr();s.start()}; print("strong timer: no 'freed' above"); do{let s=Scr2();s.start()}; print("weak: freed above")
