import itertools
v = int(open('text.txt', 'r').read())


def P1(data):
    i = 1
    sums = []
    while i < int(v/10):
        l = FindAllDivisors(i)
        sum = 0
        for s in l:
            sum += s * 10
        if (i % 10000 == 0):
            print(i, sum)
        if sum >= v:
            return i
        i += 1

    return sums


def FindAllDivisors(i):
    divisors = []
    for j in range(1, (i + 1 // 2)):
        if i % j == 0:
            divisors.append(j)
    divisors.append(i)
    return divisors


print(P1(v))
