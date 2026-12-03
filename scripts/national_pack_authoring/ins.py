# ins(s, before, text): insert lesson text before marker; handles commas for unit-end and lesson markers
def ins(s,before,t):
  i=s.index(before); head=s[:i].rstrip(); t=t.strip().rstrip(',')
  if not head.endswith(','): head+=','
  tail=s[i:]
  sep=",\n" if tail.startswith("L(") else "\n"
  return head+"\n"+t+sep+tail
