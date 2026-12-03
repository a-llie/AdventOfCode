def ImportFile(fileName):
    file = open(fileName, "r").read()
    lines = file.split("\n")
    data = {}
    data['instructions'] = []
    for i in range(len(lines)):
        l = lines[i].split(" ->")[0]
        r = lines[i].split(" -> ")[1]
        data['instructions'].append([l, r])
    data['wires'] = {}
    return data


def bit_not(n):
    return (1 << n.bit_length()) - 1 - n


def signals(data):
    backlog = []
    from_backlog = False
    for _ in data['instructions']:
        actions = _[0].split(" ")
        d = _[1]
        print(data['instructions'].index(_), _)
        offset = 2

        if ('AND' in actions):
            if (data['wires'].get(actions[0]) == None or data['wires'].get(actions[2]) == None):
                continue
            l = data['wires'][actions[0]]
            r = data['wires'][actions[2]]
            data['wires'][d] = l & r
            print(f"{d}, {data['wires'][d]}")
        elif ('OR' in actions):
            if (data['wires'].get(actions[0]) == None or data['wires'].get(actions[2]) == None):
                continue
            l = data['wires'][actions[0]]
            r = data['wires'][actions[2]]
            data['wires'][d] = l | r
            print(f"{d}, {data['wires'][d]}")
        elif ('NOT' in actions):
            if (data['wires'].get(actions[1]) == None):
                continue
            r = data['wires'][actions[1]]
            data['wires'][d] = ~r & 0xffff
        elif ('LSHIFT' in actions):
            if (data['wires'].get(actions[0]) == None):
                continue
            l = data['wires'][actions[0]]
            n = actions[2]
            data['wires'][d] = l << int(n)
            print(f"{d}, {data['wires'][d]}")
        elif ('RSHIFT' in actions):
            if (data['wires'].get(actions[0]) == None):
                continue
            l = data['wires'][actions[0]]
            n = actions[2]
            data['wires'][d] = l >> int(n)
            print(f"{d}, {data['wires'][d]}")
        else:
            if actions[0].isnumeric():
                data['wires'][d] = int(actions[0])
            else:
                continue

    print(data['wires'])


data = ImportFile("text.txt")
signals(data)
