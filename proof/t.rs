fn main(){
 let stock:u32=std::env::args().count() as u32+1; let ordered:u32=5;
 let left=stock-ordered; println!("left {left}");
 let items=vec![1,2]; let _ = items.iter().map(|i| println!("sent {i}")); println!("done, nothing sent above");
 let input=" 42 "; let input=input.trim(); let input:i32=input.parse().unwrap_or(0); println!("shadow {input}");
 let mut n=0; let code=loop{n+=1; if n==3{break n*10}}; println!("loop {code}");
 let name="Zoë!"; let r=std::panic::catch_unwind(||name[0..3].to_string()); println!("slice {:?}",r.is_err());
}
