use std::collections::HashMap;use std::cell::RefCell;use std::io::Write;
fn p<F:FnOnce()+std::panic::UnwindSafe>(n:&str,f:F){println!("{n} panics {}",std::panic::catch_unwind(f).is_err())}
struct S{items:Vec<i32>} impl S{fn t(&mut self)->Vec<i32>{std::mem::take(&mut self.items)}}
fn main(){
 if std::env::args().count()>1{let f=std::fs::File::create("/tmp/w.txt").unwrap();let mut w=std::io::BufWriter::new(f);writeln!(w,"important").unwrap();std::process::exit(0)}
 std::panic::set_hook(Box::new(|_|{}));
 p("unwrap",||{"12a".trim().parse::<i32>().unwrap();});
 let age:u32="300".parse().unwrap();println!("as {}",age as u8);
 let it=vec!["a","b","c"];print!("len-1:");for i in 0..it.len()-1{print!(" {}",it[i])}println!();
 let mut m=HashMap::new();for x in["soup","fish","cake","tea","rice"]{m.insert(x,1);}println!("map {:?}",m.keys().collect::<Vec<_>>());
 println!("newline {}","yes\n"=="yes");println!("float {}",0.1+0.2==0.3);
 p("remove",||{let mut v=vec![1,2,3,4];for i in 0..v.len(){if v[i]%2==0{v.remove(i);}}});
 p("refcell",||{let c=RefCell::new(1);let a=c.borrow_mut();let b=c.borrow();println!("{a}{b}")});
 let e:Vec<i32>=vec![];println!("sum {}",e.iter().sum::<i32>());let mut s=S{items:vec![1]};println!("take {:?} {:?}",s.t(),s.items);
}
