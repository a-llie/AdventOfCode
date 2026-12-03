def ImportFile(r):
    f = open(r, 'r')
    return f.read()


data = ImportFile('text.txt')

data = list(data)

i = ""
sum = 0
for _ in range(len(data)):
    if data[_].isnumeric() or data[_] == "-":
        i += data[_]
    else:
        if i != "":
            sum += int(i)
        i = ""

print(sum)
