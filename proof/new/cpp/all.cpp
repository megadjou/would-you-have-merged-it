// g++ -std=c++20 -w -fsanitize=address all.cpp && ./a.out N
#include <algorithm>
#include <iostream>
#include <map>
#include <memory>
#include <mutex>
#include <string>
#include <string_view>
#include <vector>
using namespace std;
struct Shape{virtual double area()const=0;~Shape(){}};struct Picture:Shape{vector<char>p;~Picture(){cout<<"picture cleaned\n";}double area()const override{return 0;}};
struct Animal{virtual string sound()const{return "...";}};struct Dog:Animal{string sound()const override{return "Woof";}};
struct M{void lock(){cout<<"locked, ";}void unlock(){cout<<"unlocked, ";}};
struct E{int health;};struct U{bool active;};struct Model{~Model(){}int x;};
const void*inside;vector<int> route(){vector<int> r(100'000);inside=&r;return r;}
string makeName(){return string(50,'n');}
void send(string s){}
int main(int c,char**v){int t=atoi(v[1]);cout<<unitbuf;
 if(t==1){vector<E> e{{1},{0}};for(auto it=e.begin();it!=e.end();++it){if(it->health<=0)e.erase(it);}cout<<"survived\n";}
 if(t==101){vector<E> e{{0},{0},{1},{1}};for(auto it=e.begin();it!=e.end();++it){if(it->health<=0)e.erase(it);}cout<<"left "<<e.size()<<"\n";}
 if(t==2){vector<U> a(1);U&l=a[0];a.push_back({});l.active=true;}
 if(t==3){Shape*s=new Picture;delete s;cout<<"deleted\n";}
 if(t==4){vector<Animal>a;a.push_back(Dog{});cout<<a[0].sound()<<"\n";}
 if(t==5){string_view l=makeName()+" logged in";cout<<l<<"\n";}
 if(t==6){M mutex;std::lock_guard<M>{mutex};cout<<"adding\n";}
 if(t==7){map<string,int>a;bool k=a["Bob"]!=0;cout<<k<<" size "<<a.size()<<"\n";}
 if(t==8){vector<U>u(2);for(auto x:u)x.active=true;cout<<u[0].active<<"\n";}
 if(t==9){string s(60,'x');send(std::move(s));cout<<"Sent: "<<s<<"|\n";}
 if(t==10){vector<int>s;cout<<s.size()-1<<"\n";long n=0;for(size_t i=0;i<s.size()-1;i++)n+=s[i]+s[i+1];}
 if(t==11){try{throw runtime_error("disk full");}catch(std::exception e){cout<<e.what()<<"\n";}}
 if(t==12){Model*m=new Model;shared_ptr<Model>a(m);shared_ptr<Model>b(m);}
 if(t==20){int*w=nullptr;delete w;auto r=route();cout<<"same place "<<(inside==&r)<<"\n";map<string,int>p{{"a",1}};
  for(string k:{"a","b"})if(auto it=p.find(k);it!=p.end())cout<<"call "<<it->second<<"\n";
  const string&n=makeName();cout<<n.size()<<"\n";cout<<1'000'000<<"\n";for(bool vip:{true,false}){const double d=[&]{if(vip)return 0.2;return 0.05;}();cout<<d<<" ";}
  vector<int>x{1,2,2,3},y=x;auto sp=[](int i){return i==2;};x.erase(remove_if(x.begin(),x.end(),sp),x.end());erase_if(y,sp);cout<<(x==y)<<"\n";for(const auto&[k,z]:p)cout<<k<<z<<"\n";}
}
