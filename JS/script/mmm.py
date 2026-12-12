import random

sort = []

while True:
    if len(sort) == 26:
        print("Todas as 26 letras já foram sorteadas!")
        break

    x = input("Continuar? 1 == sim: ").strip()

    match x:
        case "1":
            while True:
                letra = chr(64 + random.randint(1, 26))
                if letra not in sort:
                    sort.append(letra)
                    print(f"LETRA: {letra}")
                    print("Sorteadas:", sort)
                    break
        case _:
            print("Encerrando...")
            break

    

        



