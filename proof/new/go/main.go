// Runs the claims behind the Go questions. go run main.go
package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"os/exec"
	"sync"
	"time"
)

type User struct {
	Name   string
	Active bool
}
type FieldError struct{ f string }

func (e *FieldError) Error() string { return e.f }
func check(email string) error {
	var p *FieldError
	if email == "" {
		p = &FieldError{"email"}
	}
	return p
}
func try(n string, f func()) {
	defer func() {
		if r := recover(); r != nil {
			fmt.Println(n, "PANIC", r)
		}
	}()
	f()
}

type small struct{ name, email string }
type Player struct{ Lives int }

func newPlayer() *Player { p := Player{3}; return &p }

func main() {
	if len(os.Args) > 1 {
		m := map[string]int{}
		var wg sync.WaitGroup
		for i := 0; i < 50; i++ {
			wg.Add(1)
			go func() {
				defer func() { recover(); wg.Done() }()
				for j := 0; j < 100000; j++ {
					m["/"]++
				}
			}()
		}
		wg.Wait()
		return
	}
	load := func() (*User, error) { return &User{"Ada", false}, nil }
	try("shadow", func() {
		var user *User
		if true {
			user, err := load()
			if err != nil {
				return
			}
			fmt.Println("found", user.Name)
		}
		fmt.Println(user.Name)
	})
	try("nilmap", func() { var m map[string]int; m["a"]++ })
	readers := []string{"a", "b", "c"}
	t := append(readers[:2], "me")
	fmt.Println("append", t, readers)
	fmt.Println("good form refused:", check("x") != nil)
	func() {
		d, _ := os.MkdirTemp("", "x")
		defer os.RemoveAll(d)
		before, _ := os.ReadDir("/proc/self/fd")
		for i := 0; i < 100; i++ {
			f, _ := os.Create(fmt.Sprint(d, "/", i))
			defer f.Close()
		}
		after, _ := os.ReadDir("/proc/self/fd")
		fmt.Println("open files", len(after)-len(before))
	}()
	us := []User{{"a", false}, {"b", false}}
	for _, u := range us {
		u.Active = true
	}
	fmt.Println("range copy", us)
	early := 0
	for k := 0; k < 100; k++ {
		var wg sync.WaitGroup
		var mu sync.Mutex
		n := 0
		for i := 0; i < 5; i++ {
			go func() { wg.Add(1); defer wg.Done(); time.Sleep(time.Millisecond); mu.Lock(); n++; mu.Unlock() }()
		}
		wg.Wait()
		mu.Lock()
		if n < 5 {
			early++
		}
		mu.Unlock()
		time.Sleep(3 * time.Millisecond)
	}
	fmt.Println("waitgroup done too early", early, "of 100")
	b, _ := json.Marshal(small{"Ada", "a@b"})
	fmt.Println("json", string(b))
	id := 65
	fmt.Println("Order " + string(rune(id)))
	var out bytes.Buffer
	c := exec.Command(os.Args[0], "crowd")
	c.Stderr = &out
	err := c.Run()
	l, _ := out.ReadString('\n')
	fmt.Println("concurrent map:", err, l)
	func() {
		s := time.Now()
		defer fmt.Println("took", time.Since(s))
		time.Sleep(500 * time.Millisecond)
	}()
	n := 0
	for s := time.Now(); time.Since(s) < 100*time.Millisecond; n++ {
		time.Sleep(5)
	}
	fmt.Println("tries in 0.1s", n)
	// fine ones
	var mu sync.Mutex
	got := map[string]int{}
	var wg sync.WaitGroup
	for _, m := range []string{"a", "b", "c", "d"} {
		wg.Add(1)
		go func() { defer wg.Done(); mu.Lock(); got[m]++; mu.Unlock() }()
	}
	wg.Wait()
	fmt.Println("loopvar", got)
	var dis map[string]int
	fmt.Println("nil read", 10-dis["x"])
	var res []int
	res = append(res, 1)
	var none []int
	nb, _ := json.Marshal(none)
	fmt.Println("nil append", res, string(nb))
	fmt.Println("pointer", newPlayer().Lives)
	bal := 0
	add := func(c int) { mu.Lock(); defer mu.Unlock(); bal += c }
	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() { defer wg.Done(); add(1) }()
	}
	wg.Wait()
	fmt.Println("balance", bal)
	ses := map[int]bool{}
	for i := 0; i < 1000; i++ {
		ses[i] = i%2 == 0
	}
	for i, e := range ses {
		if e {
			delete(ses, i)
		}
	}
	fmt.Println("sessions left", len(ses))
	q := make(chan int, 10)
	for i := 0; i < 10; i++ {
		q <- i
	}
	close(q)
	d := 0
	for range q {
		d++
	}
	fmt.Println("jobs done", d)
	for _, day := range []string{"Sat", "Mon"} {
		p := 0
		switch day {
		case "Sat", "Sun":
			p = 20
		default:
			p = 12
		}
		fmt.Println(day, p)
	}
	_ = errors.New
	_ = io.EOF
}
