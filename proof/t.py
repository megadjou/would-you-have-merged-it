def add(item,cart=[]): cart.append(item); return cart
print(add('a'),add('b'))
rows=[1,2,3]; print('slice',rows[2:22],rows[40:60])
def find(users,n):
    for u in users:
        if u==n: break
    else: return 'not found'
    return u
print(find([1,2],2),find([1,2],9))
users=['old1','old2','new']
for u in users:
    if u.startswith('old'): users.remove(u)
print('remove',users)
b=[lambda:i for i in range(3)]; print([x() for x in b])
