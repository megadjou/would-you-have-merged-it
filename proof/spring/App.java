package p;
import jakarta.persistence.*;import java.util.*;import org.springframework.boot.*;import org.springframework.boot.autoconfigure.*;import org.springframework.context.annotation.*;
import org.springframework.data.jpa.repository.*;import org.springframework.stereotype.*;import org.springframework.transaction.annotation.*;import org.springframework.transaction.support.*;
import org.springframework.web.bind.annotation.*;import org.springframework.security.config.annotation.web.builders.*;import org.springframework.security.web.*;
@Entity class Customer{@Id @GeneratedValue Long id;String name;public Long getId(){return id;}}
@Entity(name="Orders") class Order{@Id @GeneratedValue Long id;@ManyToOne(cascade=CascadeType.ALL,fetch=FetchType.LAZY) Customer customer;@OneToMany(mappedBy="order",cascade=CascadeType.ALL) List<Item> items=new ArrayList<>();}
@Entity class Item{@Id @GeneratedValue Long id;@ManyToOne Order order;}
@Entity class Tag{@Id @GeneratedValue Long id;public boolean equals(Object o){return o instanceof Tag t&&Objects.equals(id,t.id);}public int hashCode(){return Objects.hash(id);}}
interface Customers extends JpaRepository<Customer,Long>{} interface Orders extends JpaRepository<Order,Long>{} interface Tags extends JpaRepository<Tag,Long>{}
@Service class Svc{final Customers cs;final Orders os;Svc(Customers cs,Orders os){this.cs=cs;this.os=os;}
 public void importAll(){importOne();} @Transactional public void importOne(){System.out.println("P self-call transaction active: "+TransactionSynchronizationManager.isActualTransactionActive());}
 @Transactional public void pay() throws Exception{Customer c=new Customer();c.name="checked";cs.save(c);throw new java.io.IOException("bank down");}
 @Transactional public void rename(Long id){cs.findById(id).orElseThrow().name="renamed";}
 @Transactional public int total(){int n=0;for(Order o:os.findAll())n+=o.items.size();return n;}
 @Transactional public void link(Long id){Order o=new Order();o.customer=null;Customer c=cs.getReferenceById(id);Order2.hold=c;}}
class Order2{static Object hold;}
@RestController class C{@GetMapping("/api/admin/users") String u(){return "all users";}}
@SpringBootApplication public class App{
 @Bean SecurityFilterChain f(HttpSecurity http)throws Exception{return http.authorizeHttpRequests(a->a.requestMatchers("/api/**").permitAll().requestMatchers("/api/admin/**").hasRole("ADMIN").anyRequest().authenticated()).build();}
 public static void main(String[] a)throws Exception{var x=SpringApplication.run(App.class,"--server.port=8099","--spring.jpa.properties.hibernate.generate_statistics=true","--logging.level.root=ERROR","--spring.main.banner-mode=off");
  var s=x.getBean(Svc.class);var cs=x.getBean(Customers.class);var os=x.getBean(Orders.class);var st=x.getBean(EntityManagerFactory.class).unwrap(org.hibernate.SessionFactory.class).getStatistics();
  s.importAll();s.importOne();try{s.pay();}catch(Exception e){}System.out.println("P saved after checked exception: "+cs.count());
  Customer c=cs.findAll().get(0);s.rename(c.id);System.out.println("P no save(), name now: "+cs.findById(c.id).get().name);
  for(int i=0;i<5;i++){Order o=new Order();Customer k=new Customer();o.customer=k;Item it=new Item();it.order=o;o.items.add(it);os.save(o);}
  st.clear();s.total();System.out.println("P queries for 5 orders: "+st.getPrepareStatementCount());
  st.clear();s.link(c.id);System.out.println("P getReferenceById queries: "+st.getPrepareStatementCount());
  long b=cs.count();os.deleteById(os.findAll().get(0).id);System.out.println("P customers before/after deleting one order: "+b+"/"+cs.count());
  var set=new HashSet<Tag>();Tag t=new Tag();set.add(t);x.getBean(Tags.class).save(t);System.out.println("P set still contains it: "+set.contains(t));
  var r=java.net.http.HttpClient.newHttpClient().send(java.net.http.HttpRequest.newBuilder(java.net.URI.create("http://localhost:8099/api/admin/users")).build(),java.net.http.HttpResponse.BodyHandlers.ofString());
  System.out.println("P /api/admin/users signed out: "+r.statusCode()+" "+r.body());System.exit(0);}}
