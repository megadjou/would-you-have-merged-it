import java.util.*
enum class S{A,B}
data class U(val n:String,val on:Boolean)
fun mail(us:List<U>):List<String>{val out=mutableListOf<String>(); us.forEach{ if(!it.on) return out; out.add(it.n)}; return out}
fun label(s:S)=when(s){S.A->"a";S.B->"b"}
fun main(){
 val items=listOf(1,2); try{for(i in 0..items.size)print("${items[i]} ")}catch(e:Exception){println("0..size -> "+e.javaClass.simpleName)}
 println("forEach return -> "+mail(listOf(U("ann",true),U("bob",false),U("cy",true))))
 val cart=mutableListOf<Int>(); cart.add(1); println("val list $cart"); println(label(S.B))
}
