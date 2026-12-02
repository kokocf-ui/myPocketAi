# helper: r(s,a,b) single replace; r2 second occurrence
def r(s,a,b,n=1):
    assert s.count(a)==n,(a,s.count(a)); return s.replace(a,b)
def r2(s,a,b):
    i=s.find(a); j=s.find(a,i+1); assert j>0,a; return s[:j]+b+s[j+len(a):]
