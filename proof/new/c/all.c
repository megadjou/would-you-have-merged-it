// gcc -w -fsanitize=address,undefined all.c -o all && ./all N
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define WS(price) price + 5
struct page{struct page*next;};
struct person{char n[40];int a;};
__attribute__((noinline)) char*label(int id){char t[32];snprintf(t,sizeof t,"Box %d",id);return t;}
__attribute__((noinline)) double average(double v[]){int n=sizeof(v)/sizeof(v[0]);printf("n=%d ",n);double s=0;for(int i=0;i<n;i++)s+=v[i];return s/n;}
int next_ticket(void){static int n=0;return ++n;}
void copy(char*to,const char*from){while(*to++=*from++);}
int moff=0,loff=0;void motor_off(){moff++;}void lights_off(){loff++;}
#define STOP1() motor_off(); lights_off()
#define STOP2() do { motor_off(); lights_off(); } while (0)
int main(int c,char**v){int t=atoi(v[1]);setbuf(stdout,0);
 if(t==1){int score=3;if(score=10)puts("Perfect!");printf("score %d\n",score);}
 if(t==2){char n[8];strcpy(n,v[2]);puts(n);}
 if(t==3){char*l=label(7);printf("label %p\n",(void*)l);}
 if(t==4){double d[]={1,2,3,4,5};printf("avg %f\n",average(d));}
 if(t==5){char*p=malloc(strlen(v[2]));strcpy(p,v[2]);}
 if(t==6){char*i3[]={"a","b","c"};unsigned n=3;for(unsigned i=n-1;i>=0;i--)puts(i3[i]);}
 if(t==7){printf(v[2]);puts("");}
 if(t==8){struct page*f=0;for(int i=0;i<3;i++){struct page*p=malloc(sizeof*p);p->next=f;f=p;}for(struct page*p=f;p;p=p->next)free(p);}
 if(t==9){FILE*f=fopen("/tmp/b100","wb");for(int i=0;i<100;i++)fputc(i==40?255:65,f);fclose(f);f=fopen("/tmp/b100","rb");char ch;int n=0;while((ch=fgetc(f))!=EOF)n++;printf("copied %d of 100\n",n);}
 if(t==10){printf("right:%s wrong:%s\n",strcmp("a","a")?"in":"out",strcmp("b","a")?"in":"out");}
 if(t==11){printf("%d\n",WS(20)*2);}
 if(t==12){char n[8];strncpy(n,v[2],sizeof n);printf("%s\n",n);}
 if(t==20){free(NULL);int a[]={1,2,3};printf("%d %d\n",a[2],2[a]);printf("%d ",next_ticket());printf("%d ",next_ticket());printf("%d\n",next_ticket());
  char w[]="jello";w[0]='h';puts(w);int wall=0;if(wall)STOP1();printf("old m%d l%d ",moff,loff);moff=loff=0;if(wall)STOP2();printf("new m%d l%d\n",moff,loff);
  struct person*p;printf("%zu %zu\n",sizeof*p,sizeof(struct person));int s[100]={0},q=0;for(int i=0;i<100;i++)q+=s[i];printf("sum %d\n",q);char b[20];copy(b,"copied");puts(b);}
 if(t==21){char*w="jello";w[0]='h';puts(w);}
}
