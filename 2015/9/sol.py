import itertools

def ImportFile(fileName):
    file = open(fileName, "r").read()
    lines = file.split("\n")
    data = {}
    data['edges'] = {}
    for i in range(len(lines)):
        if lines[i].split(' to ')[0] not in data['edges'].keys():
            data['edges'][lines[i].split(' to ')[0].split(' = ')[0]] = {}
        if lines[i].split('to ')[1].split(' = ')[0] not in data['edges'].keys():
            data['edges'][lines[i].split(' to ')[1].split(' = ')[0]] = {}
        data['edges'][lines[i].split(' to ')[0].split(' = ')[0]][lines[i].split(' to ')[
            1].split(' = ')[0]] = int(lines[i].split(' = ')[1])
        data['edges'][lines[i].split(' to ')[1].split(' = ')[0]][lines[i].split(' to ')[
            0].split(' = ')[0]] = int(lines[i].split(' = ')[1])

    return data


def P1(data):
    min = None
    data['permutations'] = itertools.permutations(data['edges'].keys())
    for i in data['permutations']:
        total = 0
        for j in range(len(i)-1):
            s = i[j]
            e = i[j+1]
            total += data['edges'][s][e]
        if min is None or total < min:
            min = total
    print(min)


def P2(data):
    max = None
    data['permutations'] = itertools.permutations(data['edges'].keys())
    for i in data['permutations']:
        t = 0
        for j in range(len(i)-1):
            s = i[j]
            e = i[j+1]
            t += data['edges'][s][e]
        if max is None or t > max:
            max = t
    print(max)


data = ImportFile('text.txt')
P1(data)
P2(data)
