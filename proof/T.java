import java.util.*;import java.util.concurrent.*;import java.text.*;
public class T{static int find(int low,int high){return (low+high)/2;}
public static void main(String[] a)throws Exception{
 System.out.println("binsearch mid "+find(1_200_000_000,1_300_000_000));
 List<Integer> ids=new ArrayList<>(List.of(5,1,2,3));int id=1;ids.remove(id);System.out.println("remove(1) from [5,1,2,3] -> "+ids);
 Map<String,String> m=new HashMap<>();m.put(null,"d");System.out.println("null key "+m.get(null));
 SimpleDateFormat f=new SimpleDateFormat("yyyy-MM-dd");Set<String> bad=ConcurrentHashMap.newKeySet();var ex=Executors.newFixedThreadPool(8);
 for(int i=0;i<200000;i++)ex.submit(()->{try{String s=f.format(f.parse("2026-01-15"));if(!s.equals("2026-01-15"))bad.add(s);}catch(Throwable t){bad.add(t.getClass().getSimpleName());}});
 ex.shutdown();ex.awaitTermination(30,TimeUnit.SECONDS);System.out.println("shared SimpleDateFormat wrong results: "+bad.size());
 long t=System.nanoTime();String s="";for(int i=0;i<3;i++)s="Order "+i+" for "+id+": "+a.length;System.out.println(s);}}
