import java.math.*;import java.util.*;import java.util.stream.*;
public class J2{static int fin(){int r=0;try{r=Integer.parseInt("x");}finally{return r;}}
static String sw(int d){return switch(d){case 6,7->"weekend";default->"work";};}
public static void main(String[] a){
 Long x=127L,y=127L,p=128L,q=128L;System.out.println("Long == 127:"+(x==y)+" 128:"+(p==q));
 System.out.println(new BigDecimal(0.1));System.out.println("2.0 eq 2.00 "+new BigDecimal("2.0").equals(new BigDecimal("2.00")));
 System.out.println("finally return "+fin());System.out.println("abs "+Math.abs(Integer.MIN_VALUE)%10+" "+Math.abs("polygenelubricants".hashCode())%10);
 int days=30;long ms=days*24*60*60*1000;System.out.println("ms "+ms);
 try{Stream.of("a@x","a@x").collect(Collectors.toMap(k->k,k->1));}catch(Exception e){System.out.println(e.getClass().getSimpleName());}
 System.out.println("replaceAll "+"12.04.2026".replaceAll(".","-"));
 Map<String,Integer> m=new HashMap<>();try{Integer n=false?1:m.get("k");System.out.println("tern "+n);}catch(Exception e){System.out.println("ternary "+e.getClass().getSimpleName());}
 String s=null;System.out.println("yes eq null "+"yes".equals(s)+" instanceof null "+(s instanceof String t&&!t.isEmpty()));
 System.out.println("-3%2==1 "+(-3%2==1)+" &1 "+((-3&1)==1));System.out.println(sw(6)+sw(1));
 int hit=0;outer:for(int i=0;i<5;i++)for(int j=0;j<5;j++)if(i*j==6){hit=i*10+j;break outer;}System.out.println("label "+hit);
 class R implements AutoCloseable{public void close(){System.out.println("closed");}}try(R r=new R()){throw new RuntimeException();}catch(RuntimeException e){System.out.println("after");}
 List<Integer> ids=new ArrayList<>(List.of(3,7,9,1));int id=3;ids.remove(id);System.out.println(ids);
}}
