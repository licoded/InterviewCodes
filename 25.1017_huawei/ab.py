import sys
def work():
	for line in sys.stdin:
		a = line.split()
		print(int(a[0]) + int(a[1]))
work()