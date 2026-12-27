package p;
import jakarta.persistence.*;import java.util.*;import java.util.concurrent.atomic.*;import org.springframework.boot.*;import org.springframework.boot.autoconfigure.*;import org.springframework.context.annotation.*;
import org.springframework.data.jpa.repository.*;import org.springframework.data.domain.*;import org.springframework.stereotype.*;import org.springframework.transaction.annotation.*;import org.springframework.transaction.support.*;
import org.springframework.web.bind.annotation.*;import org.springframework.security.config.annotation.web.builders.*;import org.springframework.security.web.*;import org.springframework.beans.factory.annotation.*;import org.springframework.cache.annotation.*;import org.springframework.http.*;import org.springframework.security.crypto.bcrypt.*;
enum Status{NEW,PAID}
@Entity class Author{@Id @GeneratedValue Long id;String name;Status status=Status.PAID;@Version int version;@OneToMany(mappedBy="author",cascade=CascadeType.ALL) List<Book> books=new ArrayList<>();@OneToMany(cascade=CascadeType.ALL,orphanRemoval=true) List<Note> notes=new ArrayList<>();
 public String toString(){return "Author"+books;} public String getName(){return name;}}
@Entity class Book{@Id @GeneratedValue Long id;String title;@ManyToOne(fetch=FetchType.LAZY) Author author;public String toString(){return "Book"+author;}}
@Entity class Note{@Id @GeneratedValue Long id;}
@Entity class Emp{@Id @GeneratedValue Long id;@ManyToOne(fetch=FetchType.EAGER,cascade=CascadeType.PERSIST) Dept dept;}@Entity class Dept{@Id @GeneratedValue Long id;}
interface NameOnly{String getName();}
interface Authors extends JpaRepository<Author,Long>{@org.springframework.data.jpa.repository.Query("select distinct a from Author a join fetch a.books") List<Author> withBooks();@org.springframework.data.jpa.repository.Query("select a from Author a left join fetch a.books") Page<Author> paged(Pageable p);
 @Modifying @org.springframework.data.jpa.repository.Query("update Author a set a.name='bulk'") int bulk();boolean existsByName(String n);List<NameOnly> findByNameNotNull();}
interface Books extends JpaRepository<Book,Long>{} interface Emps extends JpaRepository<Emp,Long>{}
@Service class S{@Autowired Authors as;@Autowired Books bs;@PersistenceContext EntityManager em;
 @Transactional private void priv(){System.out.println("P private @Transactional active: "+TransactionSynchronizationManager.isActualTransactionActive());}
 static void call(S s)throws Exception{var m=S.class.getDeclaredMethod("priv");m.setAccessible(true);m.invoke(s);}
 public void outer(){priv();}
 @Transactional public String stale(Long id){Author a=as.findById(id).get();as.bulk();return as.findById(id).get().name;}
 @Transactional public void swap(Long id){Author a=as.findById(id).get();a.notes=new ArrayList<>();}
 @Transactional public void addNote(Long id){as.findById(id).get().notes.add(new Note());}
 @Transactional public int inject(String n){return em.createQuery("select a from Author a where a.name = '"+n+"'").getResultList().size();}
 @Transactional public String loop(Long id){try{return as.findById(id).get().toString();}catch(StackOverflowError e){return "StackOverflowError";}}}
@Component class V{@Value("${p.t:30}") int t;final int seen;V(){seen=t;}}
@Service class Ca{int n=0;@org.springframework.cache.annotation.Cacheable("x") public List<String> list(){n++;return new ArrayList<>(List.of("a"));}}
interface Rule{} @Component class R1 implements Rule{} @Component class R2 implements Rule{} @Component class Rs{final List<Rule> all;Rs(List<Rule> all){this.all=all;}}
@Service class Shared{List<String> items=new ArrayList<>();}
@RestController class C{@Autowired Shared cart;@GetMapping("/o/{x}") ResponseEntity<String> o(@PathVariable int x){return ResponseEntity.of(x==1?Optional.of("yes"):Optional.empty());}
 @GetMapping("/add/{i}") List<String> add(@PathVariable String i){cart.items.add(i);return cart.items;}}
@SpringBootApplication @EnableCaching public class B{
 @Bean SecurityFilterChain f(HttpSecurity h)throws Exception{return h.authorizeHttpRequests(a->a.anyRequest().permitAll()).build();}
 public static void main(String[] a)throws Exception{var x=SpringApplication.run(B.class,"--server.port=8099","--spring.jpa.properties.hibernate.generate_statistics=true","--logging.level.root=ERROR","--logging.level.org.hibernate=WARN","--spring.main.banner-mode=off");
  var as=x.getBean(Authors.class);var bs=x.getBean(Books.class);var s=x.getBean(S.class);var st=x.getBean(EntityManagerFactory.class).unwrap(org.hibernate.SessionFactory.class).getStatistics();
  s.outer();var t=x.getBean(V.class);System.out.println("P @Value in constructor: "+t.seen+" later "+t.t);
  var c=x.getBean(Ca.class);c.list().add("oops");System.out.println("P cached list after someone added: "+c.list());System.out.println("P rules "+x.getBean(Rs.class).all.size());
  var e=new BCryptPasswordEncoder();System.out.println("P bcrypt same? "+e.encode("a").equals(e.encode("a"))+" matches "+e.matches("a",e.encode("a")));
  var hc=java.net.http.HttpClient.newHttpClient();for(String u:List.of("o/1","o/2","add/ann-tea","add/bob-milk")){var r=hc.send(java.net.http.HttpRequest.newBuilder(java.net.URI.create("http://localhost:8099/"+u)).build(),java.net.http.HttpResponse.BodyHandlers.ofString());System.out.println("P "+u+" "+r.statusCode()+" "+r.body());}
  Author q=new Author();q.name="ann";q=as.save(q);Book k=new Book();k.title="b1";
  Author z=new Author();z.name="zed";z.books.add(k);z=as.save(z);
  var jt=new org.springframework.jdbc.core.JdbcTemplate(x.getBean(javax.sql.DataSource.class));System.out.println("P only inverse side set, author_id = "+jt.queryForList("select author_id from book"));System.out.println("P enum stored as "+jt.queryForList("select status from author").get(0));
  Book l=new Book();l.author=q;bs.save(l);System.out.println("P toString both ways: "+s.loop(q.id));
  System.out.println("P after bulk update, findById says: "+s.stale(q.id));
  s.addNote(q.id);try{s.swap(q.id);System.out.println("P swap ok");}catch(Exception ex){Throwable r=ex;while(r.getCause()!=null)r=r.getCause();System.out.println("P replace collection: "+r.getMessage());}
  System.out.println("P injection rows: "+s.inject("x' or '1'='1"));
  Author v1=as.findById(q.id).get(),v2=as.findById(q.id).get();v1.name="1";as.save(v1);try{v2.name="2";as.save(v2);System.out.println("P version none");}catch(Exception ex){System.out.println("P version: "+ex.getClass().getSimpleName());}
  var es=x.getBean(Emps.class);for(int i=0;i<4;i++){Emp m=new Emp();m.dept=new Dept();es.save(m);}st.clear();es.findAll();System.out.println("P EAGER findAll of 4: "+st.getPrepareStatementCount()+" queries");
  st.clear();as.withBooks();System.out.println("P join fetch: "+st.getPrepareStatementCount()+" query");System.out.println("P exists "+as.existsByName("1")+" projection "+as.findByNameNotNull().get(0).getName());
  as.paged(PageRequest.of(0,1));System.exit(0);}}
