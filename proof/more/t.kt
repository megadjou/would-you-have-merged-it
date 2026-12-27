data class O(val items:MutableList<String>)
data class U(val name:String){var email=""}
class A{lateinit var token:String;fun h()="Bearer $token"}
object Config{val x=1}
fun greet(n:String="friend",e:String="!")="Hi $n$e"
fun t(n:String,f:()->Any?){try{println("$n "+f())}catch(e:Exception){println("$n throws "+e.javaClass.simpleName)}}
fun main(){
 val nn:String?=null;t("!!"){nn!!}
 val a=StringBuilder("ab").append("c").toString();println("=== "+(a==="abc")+" == "+(a=="abc"))
 t("lateinit"){A().h()};t("first"){listOf("a").first{it=="b"}};t("toInt"){"12a".toInt()}
 val o=O(mutableListOf("tea"));val c=o.copy();c.items.add("gift");println("copy "+o.items)
 val u=U("ann").apply{email="a"};val v=U("ann").apply{email="b"};println("data eq "+(u==v))
 val done=1;val total=4;println("percent "+(done/total*100))
 println("elvis "+(nn?:"Guest"));println(greet(e="?"));println((3 downTo 1).toList().toString()+(3..1).toList());println(Config===Config);val s=if(done>0)"yes" else "no";println(s)
}
