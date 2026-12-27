# Runs the claims behind the Ruby questions
def t(n) = (print n, ": "; p(begin; yield; rescue => e; "#{e.class} #{e.message[0,60]}"; end))
t("rows"){b=Array.new(3,[]);b[0]<<"X";b}
t("hash"){c=Hash.new([]);c["Rome"]<<"a";c}
t("uniq!"){%w[a b].uniq!}
t("exception"){begin;Process.kill("INT",$$);sleep 1;rescue Exception=>e;"caught #{e.class}";end}
t("zero"){0 ? "shown":"hidden"}
t("and"){v=true;s=false;(ok = v and s);ok}
t("div"){[10/4,10.fdiv(4)]}
t("text"){"5"*3}
t("dup"){o={items:["a"]};c=o.dup;c[:items]<<"s";o}
class User;attr_accessor :name;def rename(n);name=n;end;end
t("rename"){u=User.new;u.name="old";u.rename("new");u.name}
T=Struct.new(:done)
t("delete"){x=[T.new(true),T.new(true),T.new(true)];x=[1,3,5].map{|i|[i,true]};x.each{|k|x.delete(k) if k[1]};x.size}
ENV["PAYMENT_KEY"]="k"
class Payment;private;def self.secret_key;ENV["PAYMENT_KEY"];end;end
t("private"){Payment.secret_key}
t("||="){a=nil;a||="blue";b="red";b||="blue";[a,b]}
t("unless"){[true,false].map{|b|r=nil;unless b;r=1;end;r}}
def wt(x);x*1.2;end
t("return"){wt(10)}
t("&."){u=nil;u&.address&.city}
t("to_a"){nil.to_a}
t("%w"){%w[mon tue wed]==["mon","tue","wed"]}
t("case"){[3,6,17,18].map{|a|case a when 0..5 then 0 when 6..17 then 8 else 12 end}}
t("&:"){%w[a b].map(&:upcase)==%w[a b].map{|w|w.upcase}}
