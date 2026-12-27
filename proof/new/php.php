<?php // Runs the claims behind the PHP questions
error_reporting(0);
echo "strpos: "; var_dump(!strpos("https://a.b","https://"));
$p=[10,20,30];foreach($p as &$x){$x=$x*1.1;}foreach($p as $x){echo $x," ";}echo "\n";unset($x);
var_dump(md5("240610708")==md5("QNKCDZO"), md5("240610708"));
var_dump(empty("0"));
echo json_encode(array_filter([["a"=>0],["a"=>1]],fn($u)=>$u["a"])),"\n";
(function(){$isAdmin=false;$_POST=["isAdmin"=>"1","name"=>"x"];extract($_POST);var_dump($isAdmin);})();
var_dump(json_decode('{"a":1,',true)??[]);
echo date("j F Y",strtotime("03/04/2026"))," | ";var_dump(strtotime("25/12/2026"));echo date("j F Y",strtotime("25/12/2026")),"\n";
print_r(["tea","milk"]+["bread","butter"]);
$secret=md5(1000000000-37);for($i=0;$i<60;$i++)if(md5(1000000000-$i)==$secret)echo "guessed after ",$i+1,"\n";
$n=["b","a"];$s=sort($n);var_dump($s);foreach($s as $q)echo $q;echo error_get_last()["message"],"\n";
$row=["phone"=>null];var_dump(!isset($row["phone"]),array_key_exists("phone",$row));
class A{public $city="Rome";}class U{public $address=null;}
$u=null;var_dump($u?->address?->city);$u=new U;var_dump($u?->address?->city);$u->address=new A;var_dump($u?->address?->city);
var_dump($_GET["page"]??1);
var_dump("10"+5,"10 apples"+5);try{"apples"+5;}catch(TypeError $e){echo $e->getMessage(),"\n";}
$cart=["a"];$pr=$cart;$pr[]="s";echo count($cart),count($pr),"\n";
foreach(["red","green","yellow"] as $c)try{echo match($c){"red"=>"Stop","green"=>"Go"}," ";}catch(\UnhandledMatchError $e){echo "error\n";}
$a=1;$b=2;[$a,$b]=[$b,$a];echo $a,$b,"\n";
$pl=[["score"=>3],["score"=>9],["score"=>5]];$o=$pl;
usort($pl,fn($a,$b)=>$b["score"]<=>$a["score"]);usort($o,function($a,$b){if($a["score"]==$b["score"])return 0;return $a["score"]<$b["score"]?1:-1;});var_dump($pl===$o);echo $pl[0]["score"],"\n";
