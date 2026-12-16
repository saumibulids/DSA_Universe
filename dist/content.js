const topics = [
{id:'complexity',title:'Complexity & Java',group:'Foundations',time:5,icon:'◷',priority:false,desc:'Recognise growth rates, trace loops, and spot Java syntax traps.',notes:[
['Big O / Ω / Θ','O is an asymptotic upper bound, Ω lower bound, Θ tight bound. Ignore constants and smaller terms: 3n² + 5n becomes O(n²).'],
['Loop counting','Single loop O(n); two consecutive loops O(n+m); nested independent loops O(nm); i*=2 or i/=2 gives O(log n); triangular nested loop is O(n²).'],
['Recursion cost','Count calls × work per call. Factorial takes O(n) time and O(n) call-stack space. Binary search takes O(log n). Naive Fibonacci is exponential.'],
['Best / average / worst','Early termination can change the best case. Linear search: best O(1), worst O(n). Binary search requires sorted input.'],
['Memory','Input space is separate from auxiliary space. Recursion consumes call-stack memory; an array of n elements uses O(n).'],
['Java essentials','Array length: arr.length; String length: s.length(); ArrayList size: list.size(). Use .equals() for object/string value equality. int division truncates toward zero; % is remainder.']
],codes:[['Safe loop / mid / swap',`for(int i=0; i<arr.length; i++) { /* work */ }
for(int x : arr) { /* read x */ }
int mid = low + (high-low)/2;
// swap
int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;`]],mistakes:[['Wrong boundary','Use i < arr.length, not i <= arr.length.'],['Overflow','Use long for large sums, products and comparator-safe Integer.compare(a,b).'],['Wrong equality','String and boxed-object comparisons use equals(), not ==.']],quiz:[['What is the complexity of for(int i=1;i<n;i*=2)?',['O(n)','O(log n)','O(n²)','O(1)'],1,'The number doubles each iteration.'],['What is the growth of two nested n-iteration loops?',['O(n)','O(log n)','O(n²)','O(n log n)'],2,'n × n operations.']]},
{id:'arrays',title:'Arrays & Matrices',group:'Foundations',time:8,icon:'▦',priority:false,desc:'Two pointers, in-place edits, matrix traversals and prefix sums.',notes:[
['Array access','Index 0 to n−1; access/update O(1), scan O(n), insert/delete with shifting O(n). Arrays are fixed-size.'],
['Two pointers','Reverse with l=0, r=n−1 until l<r; for sorted dedup keep a write pointer; move zeros by writing all nonzeros then zeros.'],
['Rotation','One left rotation: save first, shift left, place first at last. Rotate by k: normalise k %= n; use reverse-all, reverse prefix k, reverse suffix for right rotation.'],
['Matrix multiplication','For A[r][c] and B[c][p], C[r][p]; C[i][j] += A[i][k]*B[k][j]. Time O(rcp).'],
['Matrix rotation and transpose','Square 90° clockwise: transpose then reverse every row. Any rectangular transpose creates a new [cols][rows] matrix.'],
['Spiral, diagonal, rows','Use top,bottom,left,right boundaries; check each boundary again before bottom/left passes. Main diagonal i==j; anti diagonal i+j==n−1. Row/column sum: nested loops.'],
['Prefix and difference arrays','prefix[i+1]=prefix[i]+a[i]; inclusive sum(l,r)=prefix[r+1]−prefix[l]. Range increment [l,r]: diff[l]+=x, diff[r+1]−=x when in bounds; reconstruct via cumulative sum.'],
['Partition patterns','Dutch national flag: low=0, mid=0, high=n−1; zero swap low++,mid++; one mid++; two swap high-- (do not move mid). Container max water: move the shorter side.']
],codes:[['Reverse / move zeros',`void reverse(int[] a) {
  int l=0,r=a.length-1;
  while(l<r) {
    int t=a[l]; a[l++]=a[r]; a[r--]=t;
  }
}
void moveZeroes(int[] a) {
  int k=0;
  for(int x:a) if(x!=0) a[k++]=x;
  while(k<a.length) a[k++]=0;
}`],['Rotate square matrix',`for(int i=0;i<n;i++)
  for(int j=i+1;j<n;j++){
    int t=a[i][j]; a[i][j]=a[j][i]; a[j][i]=t;
  }
for(int[] row:a) reverse(row);`],['Spiral',`int t=0,b=a.length-1,l=0,r=a[0].length-1;
while(t<=b && l<=r){
  for(int j=l;j<=r;j++) ans.add(a[t][j]); t++;
  for(int i=t;i<=b;i++) ans.add(a[i][r]); r--;
  if(t<=b){for(int j=r;j>=l;j--) ans.add(a[b][j]); b--;}
  if(l<=r){for(int i=b;i>=t;i--) ans.add(a[i][l]); l++;}
}`],['Missing number / prefix sum',`int xor=a.length;
for(int i=0;i<a.length;i++) xor ^= i ^ a[i];
// missing from 0..n
long[] p=new long[a.length+1];
for(int i=0;i<a.length;i++) p[i+1]=p[i]+a[i];
long sum=p[r+1]-p[l];`]],mistakes:[['Incorrect matrix dimensions','Rows = a.length, columns = a[0].length (guard empty arrays).'],['Spiral duplicates','Check top<=bottom and left<=right after shrinking before traversing reverse sides.'],['Write pointer','Dedup returns count k, not last index k−1.'],['Enhanced for loop','Assigning x inside for(int x:a) does not update the array.']],quiz:[['For a square matrix, transpose then reverse each row gives…',['90° clockwise','90° anticlockwise','180°','Original'],0,'Rows become columns then horizontal reversal.'],['What is inclusive sum [l,r] using prefix p with p[0]=0?',['p[r]-p[l]','p[r+1]-p[l]','p[r]-p[l-1]','p[l]-p[r]'],1,'p[i] stores sum of first i values.']]},
{id:'strings',title:'Strings & Pattern Matching',group:'Foundations',time:8,icon:'Aa',priority:false,desc:'Java strings, character frequencies, KMP and Z patterns.',notes:[
['String operations','Immutable; s.length(), s.charAt(i), s.substring(start,end), s.equals(t), s.compareTo(t), s.toCharArray(), s.split("\\s+"). StringBuilder supports append, reverse, deleteCharAt, setCharAt, toString.'],
['Palindrome / reverse','Compare characters at opposite ends. Reverse words: trim, split on whitespace, traverse words backwards. Reverse vowels: two pointers skip non-vowels.'],
['Anagram and unique','Anagram = same frequency per character; lowercase letters use int[26] with ch−\'a\'. First unique = count then scan original order. Set only checks distinctness, not counts.'],
['Compression and parsing','Count consecutive runs; append char then count if >1 (follow question output format). Toggle via Character.isUpperCase/toLowerCase. Extract digits with Character.isDigit.'],
['Multiply strings','For digits at i,j: product added to result[i+j+1]; carry left to i+j. Result length <= m+n, remove leading zeros.'],
['KMP LPS','lps[i] = length of longest proper prefix of s[0..i] also suffix. On mismatch, fall back len=lps[len−1], do not blindly reset. O(m+n) search.'],
['Z algorithm','z[i] = longest prefix matching substring starting at i. Keep match window [l,r]. Pattern matching: build Z for pattern + separator + text; z[i]>=pattern length signals match.'],
['Repeated substring / shortest palindrome','Period p=n−lps[n−1]; repeated if lps>0 and n%p==0. To prepend shortest palindrome use LPS of s + separator + reverse(s); prepend reverse of unmatched suffix.']
],codes:[['Anagrams / first unique',`boolean anagram(String a,String b){
  if(a.length()!=b.length()) return false;
  int[] cnt=new int[26];
  for(char c:a.toCharArray()) cnt[c-'a']++;
  for(char c:b.toCharArray()) cnt[c-'a']--;
  for(int x:cnt) if(x!=0) return false;
  return true;
}
// First unique: count all chars, scan original again.`],['KMP LPS and search',`int[] lps(String p){
  int[] a=new int[p.length()];
  for(int i=1,len=0;i<p.length();){
    if(p.charAt(i)==p.charAt(len)) a[i++]=++len;
    else if(len>0) len=a[len-1];
    else a[i++]=0;
  }
  return a;
}
// Nonempty p:
int[] f=lps(p);
for(int i=0,j=0;i<t.length();){
  if(t.charAt(i)==p.charAt(j)){i++;j++;}
  if(j==p.length()){ans.add(i-j);j=f[j-1];}
  else if(i<t.length() && t.charAt(i)!=p.charAt(j)){
    if(j>0) j=f[j-1]; else i++;
  }
}`],['Z-array',`int[] z=new int[s.length()];
for(int i=1,l=0,r=0;i<s.length();i++){
  if(i<=r) z[i]=Math.min(r-i+1,z[i-l]);
  while(i+z[i]<s.length() && s.charAt(z[i])==s.charAt(i+z[i])) z[i]++;
  if(i+z[i]-1>r){l=i;r=i+z[i]-1;}
}`],['String multiplication core',`int[] a=new int[x.length()+y.length()];
for(int i=x.length()-1;i>=0;i--)
 for(int j=y.length()-1;j>=0;j--){
  int sum=(x.charAt(i)-'0')*(y.charAt(j)-'0')+a[i+j+1];
  a[i+j+1]=sum%10; a[i+j]+=sum/10;
 }
// skip leading zeros; if result empty return "0"`]],mistakes:[['String API','Use length(), not size() or length. substring end is exclusive.'],['Character vs digit','\'7\'−\'0\' = 7; casting char to int instead returns character code.'],['HashSet anagrams','"aab" and "abb" have the same set but different counts.'],['KMP overlaps','After a match use j=lps[j−1], not always zero.']],quiz:[['Which string comparison tests actual content?',['a==b','a.equals(b)','a!=b','a.length==b.length'],1,'equals compares content.'],['LPS of "abab" at last index is…',['0','1','2','4'],2,'"ab" is the longest proper prefix/suffix.']]},
{id:'sorting',title:'Searching & Sorting',group:'Foundations',time:9,icon:'⇅',priority:false,desc:'Search bounds, sorting dry runs, merge inversions, quickselect.',notes:[
['Linear vs binary','Linear O(n), works unsorted. Binary O(log n), sorted input. On match store answer and move left/right for first/last occurrence. count=last−first+1 if found.'],
['Floor / ceil / sqrt','Floor = largest value ≤ x, ceil = smallest ≥ x. Binary search boundaries. Integer sqrt: largest m where (long)m*m<=x.'],
['Rotated array','At least one half is sorted when keys distinct; choose sorted half if target lies inside. Duplicates may require shrinking boundaries. Minimum: compare mid with right. Mountain peak: compare a[mid] with a[mid+1].'],
['Bubble sort','Repeatedly swap adjacent inversions. Largest settles at end each pass. Stable if swap only >; O(n²), O(n) best with swapped flag. Swap count = inversion count.'],
['Selection / insertion','Selection chooses minimum, swaps once per pass; O(n²) even sorted, usually unstable. Insertion shifts greater values right; stable and O(n) best, O(n²) worst. Shift count = inversions.'],
['Merge sort','Divide, recursively sort halves and merge. O(n log n) all cases, O(n) extra array, stable if equal taken from left. Inversions add mid−i+1 when right element < left.'],
['Quick sort / quickselect','Partition around pivot. Average O(n log n), worst O(n²), usually unstable. Quickselect recurses one side for kth element (index k−1), expected O(n).'],
['Stable records','Stable means equal keys keep original relative order. Java Arrays.sort(Object[]) is stable; primitive sort need not be. For comparator use Integer.compare.']
],codes:[['Binary search first occurrence',`int lo=0,hi=a.length-1,ans=-1;
while(lo<=hi){
 int mid=lo+(hi-lo)/2;
 if(a[mid]>=x){if(a[mid]==x) ans=mid; hi=mid-1;}
 else lo=mid+1;
}
return ans;`],['Bubble, selection, insertion',`// Bubble
for(int i=0;i<n-1;i++)
 for(int j=0;j<n-1-i;j++)
  if(a[j]>a[j+1]) swap(a,j,j+1);
// Selection
for(int i=0;i<n-1;i++){
 int m=i;
 for(int j=i+1;j<n;j++) if(a[j]<a[m]) m=j;
 swap(a,i,m);
}
// Insertion
for(int i=1;i<n;i++){
 int key=a[i],j=i-1;
 while(j>=0 && a[j]>key){a[j+1]=a[j];j--;}
 a[j+1]=key;
}`],['Merge skeleton / partition',`void mergeSort(int[] a,int l,int r){
 if(l>=r) return;
 int m=l+(r-l)/2;
 mergeSort(a,l,m);mergeSort(a,m+1,r);
 merge(a,l,m,r); // merge two sorted halves
}
int partition(int[] a,int l,int r){
 int p=a[r],i=l;
 for(int j=l;j<r;j++) if(a[j]<=p) swap(a,i++,j);
 swap(a,i,r); return i;
}
// quicksort: partition; recurse [l,p-1], [p+1,r]`]],mistakes:[['Off by one','Use lo<=hi when both ends inclusive. Update mid±1 to guarantee progress.'],['Wrong merge ranges','After splitting at mid, right is mid+1, not mid.'],['Sorted assumption','Do not run normal binary search on a rotated or unsorted array.'],['Overflow when squaring','Compute (long)mid*mid for integer square root.']],quiz:[['Which sort is normally stable and O(n log n) worst-case?',['Selection','Quick','Merge','Heap'],2,'Merge is stable when equal keys are taken from the left.'],['What is worst-case quicksort time?',['O(n)','O(n log n)','O(n²)','O(log n)'],2,'Unbalanced partitions can yield quadratic work.']]},
{id:'recursion',title:'Recursion & Backtracking',group:'Foundations',time:7,icon:'↶',priority:false,desc:'Base case, choices, undo; permutations, maze, Sudoku, N-Queens.',notes:[
['Recursion pattern','Base case stops; recursive case reduces problem. Factorial n<=1 -> 1; gcd(a,b) -> b==0?a:gcd(b,a%b). Binary conversion recurse n/2 then print n%2.'],
['Exponentiation','power(x,0)=1; compute half once, square it, multiply by x if exponent odd. O(log exp), assuming nonnegative exponent.'],
['Backtracking','Choose → recurse → undo. A boolean used[] prevents reusing indices in permutations. Subsequence recursion: pick/skip each element.'],
['Permutations & binary strings','Permutations n! outputs, each length n; binary strings 2^n outputs. Generate with a mutable path or new string. Duplicate characters need skip logic for unique permutations.'],
['N-Queens / Sudoku','N-Queens: place per row, reject same col, row−col and row+col diagonals. Sudoku: find empty cell, try digits 1..9 if allowed in row, col, 3×3 box; undo on failure.'],
['Maze and word search','Check bounds, obstacles, matching char, visited. Mark, explore 4 directions, unmark. Unique Path III counts valid routes that visit all walkable cells exactly once.']
],codes:[['Permutations',`void perm(String s,boolean[] used,String cur,List<String> out){
 if(cur.length()==s.length()){out.add(cur);return;}
 for(int i=0;i<s.length();i++){
   if(used[i]) continue;
   used[i]=true;
   perm(s,used,cur+s.charAt(i),out);
   used[i]=false;
 }
}`],['Choose / skip subset',`void subsets(int[] a,int i,List<Integer> path){
 if(i==a.length){out.add(new ArrayList<>(path));return;}
 path.add(a[i]); subsets(a,i+1,path);
 path.remove(path.size()-1); subsets(a,i+1,path);
}`],['Grid backtracking shape',`boolean search(int r,int c,int i){
 if(i==word.length()) return true;
 if(r<0||c<0||r>=R||c>=C||vis[r][c]||
    board[r][c]!=word.charAt(i)) return false;
 vis[r][c]=true;
 boolean ok=search(r+1,c,i+1)||search(r-1,c,i+1)||
            search(r,c+1,i+1)||search(r,c-1,i+1);
 vis[r][c]=false; return ok;
}`]],mistakes:[['No base case','Recursive call must eventually reach a terminating condition.'],['Forget undo','Reset used[i]/visited and remove path after recursive call.'],['Aliased path','Use new ArrayList<>(path) when storing a result.'],['Return too early','Return success immediately only when appropriate; otherwise continue exploring alternatives.']],quiz:[['How many permutations of n distinct letters exist?',['n²','n!','2^n','n'],1,'Each position has one fewer remaining choice.'],['Why unmark visited after a backtracking branch?',['To allow alternative valid paths','To erase all results','To sort the grid','To stop recursion'],0,'Restore the state for sibling branches.']]},
{id:'linked',title:'Linked Lists',group:'Linear structures',time:10,icon:'⛓',priority:true,desc:'Singly, doubly and circular lists; slow/fast, reverse, merge and carry.',notes:[
['Singly linked','Node contains data,next. No random access. Search/index O(n); insert/delete at head O(1); append O(1) with tail; delete given predecessor O(1).'],
['Dummy node','A temporary dummy makes head insertion/deletion and merging uniform. Return dummy.next, not dummy.'],
['Reverse pointers','prev=null, curr=head. Save next=curr.next, curr.next=prev, prev=curr, curr=next. Return prev.'],
['Slow/fast pointers','slow moves 1, fast moves 2. Middle: stop when fast==null or fast.next==null. Cycle: if slow==fast after moving, cycle exists. To find entry set slow=head and move both once.'],
['Palindrome','Find middle, reverse second half, compare with first while second != null; optionally restore second half. Odd length may include middle harmlessly.'],
['Add two lists','Digits reverse order: sum=carry + current digits, node=sum%10, carry=sum/10; continue while either list or carry exists.'],
['Doubly linked','prev and next. Insert between p,q: new.prev=p, new.next=q, p.next=new, q.prev=new. Delete reconnect both directions; handle head/tail. Rotate by split/rejoin.'],
['Circular linked','Last points to head. Traverse do-while until curr==head, not until null. With tail pointer, head=tail.next. Split using fast/slow and close both cycles.'],
['Other patterns','Merge sorted lists with dummy. Intersection by node identity (not value), redirect each pointer to other head at null. Delete non-tail given node by copying next.data and skipping next. Reverse sublist via head insertion.']
],codes:[['Reverse and cycle',`Node reverse(Node head){
 Node prev=null,curr=head;
 while(curr!=null){
   Node next=curr.next;
   curr.next=prev;prev=curr;curr=next;
 }
 return prev;
}
boolean cycle(Node head){
 Node slow=head,fast=head;
 while(fast!=null && fast.next!=null){
   slow=slow.next;fast=fast.next.next;
   if(slow==fast) return true;
 }
 return false;
}`],['Add numbers',`Node dummy=new Node(0),tail=dummy;
int carry=0;
while(a!=null||b!=null||carry!=0){
 int sum=carry;
 if(a!=null){sum+=a.data;a=a.next;}
 if(b!=null){sum+=b.data;b=b.next;}
 tail.next=new Node(sum%10);tail=tail.next;
 carry=sum/10;
}
return dummy.next;`],['Merge sorted lists',`Node d=new Node(0),t=d;
while(a!=null && b!=null){
 if(a.data<=b.data){t.next=a;a=a.next;}
 else{t.next=b;b=b.next;}
 t=t.next;
}
t.next=(a!=null?a:b);
return d.next;`],['Intersection and circular traverse',`Node p=a,q=b;
while(p!=q){
 p=(p==null?b:p.next);
 q=(q==null?a:q.next);
}
return p;
// Circular traversal:
if(head!=null){
 Node c=head;
 do{System.out.print(c.data+" ");c=c.next;}while(c!=head);
}`]],mistakes:[['Lose next node','Store curr.next before changing curr.next.'],['Null pointer','In fast/slow, check fast!=null && fast.next!=null in that order.'],['Infinite circular traversal','Circular tail never points to null; stop at original head.'],['Wrong identity','Cycle and intersection compare references (==), not data.'],['Head return','Reversal returns prev; deletion may change head; retain returned pointer.']],quiz:[['What is the correct return of iterative reversal?',['curr','head','prev','next'],2,'curr is null at termination, prev is new head.'],['Detect cycle using fast/slow: what condition indicates one?',['slow.data==fast.data','slow==fast after movement','fast==null','slow==head initially'],1,'Meeting at same node reference proves a cycle.']]},
{id:'stack',title:'Stacks & Expressions',group:'Linear structures',time:10,icon:'▤',priority:true,desc:'LIFO, prefix/postfix, brackets, monotonic stacks and minimum stack.',notes:[
['Stack operations','LIFO: push adds top, pop removes top, peek views top. Array top starts −1; push arr[++top]=x, pop arr[top--]. Underflow empty; overflow fixed capacity full.'],
['Infix / prefix / postfix','Infix A+B; prefix +AB (Polish); postfix AB+ (Reverse Polish). Parentheses > exponent > */% > +−. +−*/% left associative, exponent right associative. Java ^ is XOR, not exponent.'],
['Infix → postfix','Scan left to right: operand output; ( push; ) pop until (; operator pop stronger, or equal if incoming op left-associative; push operator. Drain remaining operators.'],
['Postfix evaluation','Scan left→right; operand push; operator: right=pop(), left=pop(), push(left op right). Example 9 2 3 * − = 9−6=3.'],
['Prefix evaluation','Scan right→left; operand push; operator: left=pop(), right=pop(). Example + 7 * 2 3 = 13.'],
['Balanced brackets','Push opening; closing must match top, else false. Ignore nonbrackets when specified. End stack empty. For { } minimum reversal, odd length impossible; cancel matched pairs; answer ceil(open/2)+ceil(close/2).'],
['Next greater','Traverse right to left, pop <= current, top is next greater or −1; push current. Each element pushed/popped once O(n).'],
['Min stack','Maintain another stack of running minimums (push min(current, old min) for every value); pop both; min O(1). Stack also supports DFS, undo, reversing.']
],codes:[['Valid bracket syntax',`Deque<Character> st=new ArrayDeque<>();
for(char c:s.toCharArray()){
 if(c=='('||c=='['||c=='{') st.push(c);
 else if(c==')'||c==']'||c=='}'){
  if(st.isEmpty()) return false;
  char x=st.pop();
  if(c==')'&&x!='(' || c==']'&&x!='[' || c=='}'&&x!='{') return false;
 }
}
return st.isEmpty();`],['Next greater on right',`Deque<Integer> st=new ArrayDeque<>();
int[] ans=new int[a.length];
for(int i=a.length-1;i>=0;i--){
 while(!st.isEmpty() && st.peek()<=a[i]) st.pop();
 ans[i]=st.isEmpty()?-1:st.peek();
 st.push(a[i]);
}
return ans;`],['Postfix evaluation (space-separated)',`Deque<Integer> st=new ArrayDeque<>();
for(String t:s.trim().split("\\\\s+")){
 if(t.matches("-?\\\\d+")) st.push(Integer.parseInt(t));
 else{
   int b=st.pop(),a=st.pop();
   switch(t){
    case "+":st.push(a+b);break;
    case "-":st.push(a-b);break;
    case "*":st.push(a*b);break;
    case "/":st.push(a/b);break;
   }
 }
}
return st.pop();`]],mistakes:[['Operand order','For postfix, second popped is left operand; prefix scans reverse and first popped is left operand.'],['peek vs pop','peek does not remove. Java Stack.empty() / isEmpty(); pop empty throws.'],['Associativity','Equal precedence operators pop for left-associative operators, not right-associative exponent.'],['Operator ^','In Java ^ performs bitwise XOR; Math.pow for exponent (cast carefully).']],quiz:[['Evaluate 6 2 3 + * 4 −.',['26','16','30','−26'],0,'2+3=5; 6×5=30; 30−4=26.'],['Postfix of A+B*C is…',['AB+C*','ABC*+','+A*BC','AB*C+'],1,'Multiply B and C first.'],['Prefix of (A+B)*C is…',['*+ABC','AB+C*','+A*BC','*A+BC'],0,'Root operator *, left prefix +AB, right C.']]},
{id:'queue',title:'Queues, Circular & Deques',group:'Linear structures',time:8,icon:'☷',priority:true,desc:'FIFO behavior, circular index simulation and Java collection traps.',notes:[
['Queue basics','FIFO: enqueue rear, dequeue front. offer/add insert; poll/remove remove; peek/element inspect. poll and peek return null when empty; remove and element throw.'],
['Java ArrayDeque','Queue<Integer> q=new ArrayDeque<>(); no null values. Deque supports addFirst/addLast, pollFirst/pollLast, peekFirst/peekLast. push/pop = first-end LIFO.'],
['Circular queue','Use front=0,rear=−1,size=0. Insert rear=(rear+1)%capacity; dequeue front=(front+1)%capacity. Empty size==0, full size==capacity. One-slot-unused convention full=(rear+1)%capacity==front.'],
['Deque types','Input-restricted: insert one end, remove both. Output-restricted: insert both ends, remove one.'],
['Queue using two stacks','in holds newest; transfer in→out only when out empty. dequeue out.pop(). Amortised O(1), worst single operation O(n).'],
['Reverse / mirror','Reverse using stack: poll all into stack, pop to queue. Mirror queue of n elements: append reversed original (follow required definition). Reverse first k: stack first k, append, rotate n−k.'],
['PriorityQueue','Not FIFO. Default min heap; Collections.reverseOrder() gives max heap. offer/poll O(log n), peek O(1). Duplicate priorities allowed; ties unspecified unless custom tiebreak. Iterator NOT sorted.']
],codes:[['Array circular queue',`// fields: int[] a; int front=0,rear=-1,size=0;
boolean enqueue(int x){
 if(size==a.length) return false;
 rear=(rear+1)%a.length; a[rear]=x; size++;
 return true;
}
int dequeue(){
 if(size==0) throw new NoSuchElementException();
 int x=a[front]; front=(front+1)%a.length; size--;
 return x;
}`],['Queue using two stacks',`Deque<Integer> in=new ArrayDeque<>(),out=new ArrayDeque<>();
void push(int x){in.push(x);}
int pop(){
 if(out.isEmpty()) while(!in.isEmpty()) out.push(in.pop());
 return out.pop();
}
int peek(){
 if(out.isEmpty()) while(!in.isEmpty()) out.push(in.pop());
 return out.peek();
}`],['Reverse first k',`int n=q.size();
Deque<Integer> st=new ArrayDeque<>();
for(int i=0;i<k;i++) st.push(q.poll());
while(!st.isEmpty()) q.offer(st.pop());
for(int i=0;i<n-k;i++) q.offer(q.poll());`]],mistakes:[['Wrong end','Queue removes front, stack removes newest; use addLast/pollFirst for FIFO.'],['Circular modulo','Wrap index by % capacity, not queue size. Track count so full and empty are distinct.'],['Nullable primitive','poll() returns Integer null on empty; assigning to int throws NullPointerException.'],['PriorityQueue order','Do not assume iteration returns sorted order; poll repeatedly.']],quiz:[['What does poll() return on an empty ArrayDeque?',['0','null','−1','Exception'],1,'poll returns null; remove throws.'],['Capacity 5, rear=4. Next circular rear?',['5','0','4','1'],1,'(4+1)%5 = 0.'],['PriorityQueue iterator order is…',['Always sorted','Reverse sorted','Unspecified heap order','FIFO'],2,'Only peek/poll guarantee priority.']]},
{id:'tree',title:'Binary Trees',group:'Hierarchies',time:10,icon:'⌘',priority:true,desc:'Terminology, recursive patterns, traversal and paths.',notes:[
['Tree terms','Root depth 0; leaf height 0 (edge convention); node degree = children count; n nodes have n−1 edges. Height = max edge distance to leaf. Height in nodes = edge height+1.'],
['Types','Full: each node 0 or 2 children (leaves=internal+1). Complete: all levels full except last filled left to right. Perfect: all internal nodes 2 children, leaves same level. Balanced: heights constrained.'],
['Formulas','At depth d at most 2^d nodes. Height h max nodes=2^(h+1)−1; min possible edge height for n nodes=floor(log2 n); skewed height=n−1.'],
['Array representation','0-based: left=2i+1, right=2i+2, parent=(i−1)/2 (for i>0). 1-based: left=2i, right=2i+1,parent=i/2.'],
['Traversal mnemonic','Pre = NLR, In = LNR, Post = LRN, Level = queue. Reverse inorder = RNL. DFS stack/recursion; BFS queue. O(n) time.'],
['Count / sum / height','Null returns 0 for count/sum; then root contribution + left + right. Edge height: null −1, leaf 0; node height: null 0, leaf 1. Leaf if both children null.'],
['Build from array / level order','Queue parents and attach children left then right; do not construct placeholder nodes if −1 represents null. Complete non-null array: child indices 2i+1,2i+2.'],
['Reconstruct inorder+postorder','Last postorder element is root. Split inorder at root. Build right then left if consuming postorder backward. Unique values assumed.'],
['Root-to-leaf paths','Append current value to path; at leaf print path and length (number of edges if root starts 0); return 1 for leaf to count paths. Pass new String or undo list.']
],codes:[['Recursive count / sum / height',`int count(Node r){
 if(r==null)return 0;
 return 1+count(r.left)+count(r.right);
}
int sum(Node r){
 if(r==null)return 0;
 return r.data+sum(r.left)+sum(r.right);
}
int height(Node r){
 if(r==null)return -1;
 return 1+Math.max(height(r.left),height(r.right));
}`],['Traversal skeleton',`void inorder(Node r){
 if(r==null)return;
 inorder(r.left);
 System.out.print(r.data+" ");
 inorder(r.right);
}
// preorder: print before left
// postorder: print after right
Deque<Node> st=new ArrayDeque<>();
Node cur=root;
while(cur!=null||!st.isEmpty()){
 while(cur!=null){st.push(cur);cur=cur.left;}
 cur=st.pop();System.out.print(cur.data+" ");cur=cur.right;
}`],['Level order / right neighbour',`if(root==null)return;
Queue<Node> q=new ArrayDeque<>(); q.offer(root);
while(!q.isEmpty()){
 int size=q.size();
 for(int i=0;i<size;i++){
  Node t=q.poll();
  // next node in same level is q.peek() if i<size-1
  if(t.left!=null)q.offer(t.left);
  if(t.right!=null)q.offer(t.right);
 }
}`],['Print and count leaf paths',`int paths(Node r,String path,int length){
 if(r==null)return 0;
 path+=r.data+" ";
 if(r.left==null && r.right==null){
   System.out.println(path+length);return 1;
 }
 return paths(r.left,path,length+1)+paths(r.right,path,length+1);
}
// paths(root,"",0)`]],mistakes:[['Height convention','Check whether height measured in edges or nodes; adjust base case.'],['Leaf vs non-leaf','Leaf requires left==null && right==null, not OR.'],['Lost recursive return','When computing count/sum/height return the combined recursive values.'],['Level size changes','Capture q.size() before the level loop; enqueuing children changes current size.'],['Null child','Never enqueue null into ArrayDeque.']],quiz:[['A perfect binary tree of edge height 3 has max nodes?',['7','8','15','16'],2,'2^(3+1)−1=15.'],['At zero-based index 5, child indices are…',['10,11','11,12','6,7','12,13'],1,'2i+1 and 2i+2.'],['What traversal visits root after both subtrees?',['Preorder','Inorder','Postorder','Level'],2,'Postorder is LRN.']]},
{id:'bst',title:'Binary Search Trees',group:'Hierarchies',time:8,icon:'⋔',priority:true,desc:'Search, insert, validate, delete, kth smallest and LCA.',notes:[
['BST invariant','All left subtree values smaller, all right subtree values larger (strict if no duplicates). Inorder yields sorted order. Checking only immediate children is insufficient.'],
['Complexities','Search/insert/delete O(h): balanced O(log n), skewed O(n). Inserting sorted keys into ordinary BST can create a chain.'],
['Min/max','Min follows left pointers from original root; max follows right from original root. Do not reuse min node as max starting point.'],
['Insertion','If root null create node. Smaller: root.left=insert(root.left,x); larger: root.right=insert(root.right,x). Return root.'],
['Deletion','No child: return null; one child: return that child; two children: replace with min of right subtree (successor) or max of left, then delete replacement node.'],
['kth smallest','Inorder, count visited nodes; kth is 1-based. Reverse inorder for kth largest.'],
['LCA / balanced BST','Both values smaller -> left; both larger -> right; otherwise current is split point (assuming keys exist). Sorted array to balanced BST choose middle recursively.']
],codes:[['Search + insert',`Node search(Node r,int x){
 while(r!=null && r.data!=x)
  r=x<r.data?r.left:r.right;
 return r;
}
Node insert(Node r,int x){
 if(r==null)return new Node(x);
 if(x<r.data)r.left=insert(r.left,x);
 else if(x>r.data)r.right=insert(r.right,x);
 return r;
}`],['Validate BST',`boolean valid(Node r,long lo,long hi){
 if(r==null)return true;
 if(r.data<=lo||r.data>=hi)return false;
 return valid(r.left,lo,r.data)&&valid(r.right,r.data,hi);
}
// valid(root,Long.MIN_VALUE,Long.MAX_VALUE)`],['Delete',`Node delete(Node r,int x){
 if(r==null)return null;
 if(x<r.data)r.left=delete(r.left,x);
 else if(x>r.data)r.right=delete(r.right,x);
 else{
   if(r.left==null)return r.right;
   if(r.right==null)return r.left;
   Node s=r.right;while(s.left!=null)s=s.left;
   r.data=s.data;r.right=delete(r.right,s.data);
 }
 return r;
}`],['Sorted array to BST / LCA',`Node build(int[] a,int l,int r){
 if(l>r)return null;
 int m=l+(r-l)/2;
 Node t=new Node(a[m]);
 t.left=build(a,l,m-1);t.right=build(a,m+1,r);
 return t;
}
Node lca(Node r,int a,int b){
 while(r!=null){
  if(a<r.data&&b<r.data)r=r.left;
  else if(a>r.data&&b>r.data)r=r.right;
  else return r;
 }
 return null;
}`]],mistakes:[['Child assignment','Always reconnect r.left/r.right to recursive insert/delete.'],['Validation range','Use strict long bounds to validate entire subtrees and allow Integer.MIN/MAX.'],['Find min AND max','Use separate pointers initialised at original root.'],['Deletion successor','Remove original successor after copying its data.'],['K index','kth smallest is typically k=1 means first value.']],quiz:[['What is the worst height (edges) of a BST with n nodes?',['log n','n−1','n/2','1'],1,'Sorted insertions can create a chain.'],['Two-child deletion may use…',['Minimum in right subtree','Maximum in right subtree','Any leaf','Parent only'],0,'Inorder successor is minimum in right subtree.']]},
{id:'heap',title:'Heaps & Priority Queues',group:'Hierarchies',time:8,icon:'△',priority:true,desc:'Heapify, index formulas, K elements, top frequency and rope cost.',notes:[
['Heap shape and order','Complete binary tree. Max heap parent≥children; min heap parent≤children. Root is extreme. Siblings have no required order; heap array not necessarily sorted.'],
['Indices','0-based left=2i+1, right=2i+2, parent=(i−1)/2. Last non-leaf=n/2−1. Height floor(log₂ n).'],
['Insert / delete root','Insert at end then sift up; replace root with last then sift down. Compare with more extreme child. O(log n); root lookup O(1).'],
['Build heap / heapsort','Bottom-up heapify from n/2−1 to 0: O(n), not O(n log n). Heapsort max-heap then swap root with last, shrink, heapify: O(n log n), in-place, unstable.'],
['K largest / smallest','Max heap poll k for largest; min heap poll k for smallest. More efficient k largest use min heap of size k; k smallest use max heap of size k.'],
['Top K frequent','Count in HashMap then max heap comparing frequency descending. Heap can store keys. Equal frequencies tie as comparator decides.'],
['Connect ropes/sticks','Always combine two smallest, add sum to total, push sum back, repeat until one remains. Greedy min-heap, O(n log n).']
],codes:[['Max heapify + build',`void heapify(int[] a,int n,int i){
 int largest=i,l=2*i+1,r=2*i+2;
 if(l<n&&a[l]>a[largest])largest=l;
 if(r<n&&a[r]>a[largest])largest=r;
 if(largest!=i){swap(a,i,largest);heapify(a,n,largest);}
}
// bottom up
for(int i=n/2-1;i>=0;i--)heapify(a,n,i);
// heapsort
for(int end=n-1;end>0;end--){
 swap(a,0,end);heapify(a,end,0);
}`],['Top K frequent',`Map<Integer,Integer> map=new HashMap<>();
for(int x:a) map.put(x,map.getOrDefault(x,0)+1);
PriorityQueue<Integer> pq=new PriorityQueue<>(
 (x,y)->Integer.compare(map.get(y),map.get(x)));
pq.addAll(map.keySet());
int[] ans=new int[k];
for(int i=0;i<k;i++)ans[i]=pq.poll();`],['K largest / ropes',`PriorityQueue<Integer> pq=new PriorityQueue<>();
for(int x:a){pq.offer(x);if(pq.size()>k)pq.poll();}
// pq contains k largest, root is kth largest
PriorityQueue<Long> ropes=new PriorityQueue<>();
for(int x:a)ropes.offer((long)x);
long cost=0;
while(ropes.size()>1){
 long s=ropes.poll()+ropes.poll();
 cost+=s;ropes.offer(s);
}`]],mistakes:[['Wrong comparator','Default PQ is min. Max uses Collections.reverseOrder() or (a,b)->Integer.compare(b,a).'],['Heapify bounds','Check child index < n before reading it. Heapsort passes current heap size, not full array.'],['Build complexity','Bottom-up heap construction is O(n), though n sequential offers are O(n log n).'],['Ropes loop','While size>1 because two elements are needed per merge.'],['Validate heap','Check complete shape as well as parent-child ordering when given a tree.']],quiz:[['Time for bottom-up build heap?',['O(log n)','O(n)','O(n log n)','O(n²)'],1,'Most nodes are close to the leaves.'],['Which heap for connecting sticks at minimum cost?',['Max','Min','Stack','BST'],1,'Always merge two smallest weights.']]},
{id:'graph',title:'Graphs & Traversals',group:'Networks',time:12,icon:'✣',priority:true,desc:'Graph terminology, BFS/DFS, adjacency lists, cycle checks and path tracing.',notes:[
['Terminology','V vertices, E edges. Undirected edge both ways; directed edge u→v. Simple path has no repeated vertices; cycle returns to start. Isolated degree 0.'],
['Degree and edge formulas','Undirected sum degrees=2E; directed sum indegrees=sum outdegrees=E. Simple undirected max E=V(V−1)/2; directed without self-loops max V(V−1). Connected undirected V−1 edges iff tree.'],
['Representations','Edge list stores (u,v,weight), O(E) edge records; adjacency list O(V+E), twice entries for undirected edges; matrix O(V²), edge lookup O(1), symmetric if undirected, diagonal 0 without self-loops.'],
['BFS','Queue, level-wise. Mark visited when enqueuing. Shortest number of edges in unweighted graph. Distance neighbour = current+1, parent set when discovered. O(V+E) list, O(V²) matrix.'],
['DFS','Recursive call stack / explicit stack. Mark before exploring. Order depends on neighbour order; iterative stack may need push reverse order to match recursive DFS. O(V+E).'],
['Disconnected graphs','Start BFS/DFS for every unvisited vertex; one source only reaches its component. Number of starts = connected components in undirected graph.'],
['Cycle detection','Undirected DFS: visited neighbour other than parent -> cycle (simple graph). Directed DFS: back edge to recursion-stack node -> cycle; 0=unseen,1=active,2=done.'],
['Topological & bipartite','Topological sort only DAG; Kahn uses indegree-0 queue; if processed<V cycle. Bipartite: 2-color BFS/DFS, reject same colors on edge; undirected iff no odd cycle.'],
['Graph question traces','For BFS queue: remove front, enqueue unvisited neighbours in stated order. Parent is first discovery. DFS depth first and backtrack. For exact order check alphabetical/index ordering.'],
['Grids / islands','Grid cells are vertices; edges 4-neighbour (or 8 when stated). Flood fill visited land; each new island starts DFS/BFS. O(rows×cols).']
],codes:[['Adjacency list + BFS',`List<List<Integer>> adj=new ArrayList<>();
for(int i=0;i<n;i++)adj.add(new ArrayList<>());
for(int[] e:edges){
 adj.get(e[0]).add(e[1]);
 adj.get(e[1]).add(e[0]); // omit for directed
}
boolean[] vis=new boolean[n];
Queue<Integer> q=new ArrayDeque<>();
q.offer(src);vis[src]=true;
while(!q.isEmpty()){
 int u=q.poll();System.out.print(u+" ");
 for(int v:adj.get(u))
  if(!vis[v]){vis[v]=true;q.offer(v);}
}`],['Recursive DFS / components',`void dfs(int u){
 vis[u]=true;
 for(int v:adj.get(u))if(!vis[v])dfs(v);
}
// outside dfs:
int components=0;
for(int i=0;i<n;i++)
 if(!vis[i]){components++;dfs(i);}`],['Undirected and directed cycles',`boolean undirected(int u,int parent){
 vis[u]=true;
 for(int v:adj.get(u)){
   if(!vis[v]){if(undirected(v,u))return true;}
   else if(v!=parent)return true;
 }
 return false;
}
boolean directed(int u){
 state[u]=1;
 for(int v:adj.get(u)){
   if(state[v]==1)return true;
   if(state[v]==0&&directed(v))return true;
 }
 state[u]=2;return false;
}`],['Unweighted shortest path',`Arrays.fill(dist,-1);Arrays.fill(parent,-1);
Queue<Integer> q=new ArrayDeque<>();
q.offer(src);dist[src]=0;
while(!q.isEmpty()){
 int u=q.poll();
 for(int v:adj.get(u))if(dist[v]==-1){
  dist[v]=dist[u]+1;parent[v]=u;q.offer(v);
 }
}
// if dist[target]!=-1: follow parent to -1, reverse path`]],mistakes:[['Visited too late','Mark when enqueued, not when dequeued, to prevent duplicate enqueue and wrong parent.'],['Directed vs undirected','Undirected addEdge needs both directions. Directed only one.'],['Parent vs recursion stack','Undirected parent check does not solve directed cycle detection.'],['Disconnected graph','One BFS/DFS may not visit all vertices; loop over all starts.'],['Immutable adjacency','List.of(...) is immutable; use new ArrayList<>(List.of(...)) if modifying.']],quiz:[['Which algorithm finds shortest paths in an unweighted graph?',['DFS','BFS','Heap sort','Selection sort'],1,'BFS explores by distance in edges.'],['For undirected graph E=7, sum of degrees?',['7','14','21','49'],1,'Every edge contributes 2.'],['Graph with V=6 simple undirected max edges?',['6','12','15','30'],2,'6×5/2=15.'],['Topological ordering requires…',['Any graph','Undirected tree','Directed acyclic graph','Complete graph'],2,'Only DAGs have a valid ordering.']]},
{id:'shortest',title:'Shortest Path Algorithms',group:'Networks',time:8,icon:'⌁',priority:true,desc:'Dijkstra, Floyd-Warshall and Bellman-Ford negative cycles.',notes:[
['Dijkstra','Single-source shortest distance on nonnegative edge weights. Greedy select smallest tentative distance, relax. PQ uses (node,distance); skip stale entries. O((V+E)log V) with standard simple graph adjacency list heap implementation.'],
['Relaxation','dist[v]=min(dist[v],dist[u]+w). Start dist[src]=0 and others INF. Keep previous vertex to reconstruct shortest path. Traversal order not necessarily a single shortest path.'],
['Dijkstra dry run','Edges S–A=4, S–B=2, B–A=1, A–T=3, B–T=8. Visit S(0), B(2), A(3), T(6). Shortest S→B→A→T total 6.'],
['Floyd-Warshall','All pairs shortest paths, dynamic programming. Initialise d[i][i]=0, direct edges min weight, absent INF. For intermediate k outermost, d[i][j]=min(d[i][j], d[i][k]+d[k][j]). Time O(V³), space O(V²).'],
['Floyd negative weights','Supports negative edges but finite shortest paths not defined for affected pairs with negative cycles. d[i][i]<0 indicates negative cycle.'],
['Bellman-Ford','Single-source handles negative edges. Relax all E edges V−1 times; further improvement from a reachable vertex means reachable negative cycle. O(VE). For any negative cycle, initialise all dist=0 as a virtual source.']
],codes:[['Dijkstra with long distances',`long INF=Long.MAX_VALUE/4;
long[] d=new long[n];Arrays.fill(d,INF);
PriorityQueue<long[]> pq=new PriorityQueue<>((a,b)->Long.compare(a[1],b[1]));
d[src]=0;pq.offer(new long[]{src,0});
while(!pq.isEmpty()){
 long[] cur=pq.poll();int u=(int)cur[0];
 if(cur[1]!=d[u])continue;
 for(int[] e:adj.get(u)){
  int v=e[0],w=e[1];
  if(d[u]+w<d[v]){
   d[v]=d[u]+w;pq.offer(new long[]{v,d[v]});
  }
 }
}`],['Floyd-Warshall',`// d initialized; INF is safely large
for(int k=0;k<n;k++)
 for(int i=0;i<n;i++)
  for(int j=0;j<n;j++)
   if(d[i][k]!=INF && d[k][j]!=INF)
    d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
// negative cycle if any d[i][i]<0`],['Bellman-Ford',`Arrays.fill(d,INF);d[src]=0;
for(int i=1;i<n;i++)
 for(int[] e:edges){
  int u=e[0],v=e[1],w=e[2];
  if(d[u]!=INF&&d[u]+w<d[v])d[v]=d[u]+w;
 }
for(int[] e:edges)
 if(d[e[0]]!=INF&&d[e[0]]+e[2]<d[e[1]])return true;
return false;`]],mistakes:[['Negative edges','Dijkstra not guaranteed with negative weights. Use Bellman-Ford or Floyd-Warshall as applicable.'],['Floyd loop order','k must be outermost to permit intermediates progressively.'],['Infinity overflow','Guard inaccessible distances and use safely large long INF.'],['PQ stale entries','Skip if popped distance differs from current dist[u].'],['Incorrect target','Dijkstra visitation order is not the shortest path itself; use predecessor pointers.']],quiz:[['Dijkstra is…',['Greedy, single source','DP, all pairs','DFS, single source','Greedy, all pairs'],0,'Works for nonnegative weights from one source.'],['Floyd-Warshall time complexity?',['O(V+E)','O(V²)','O(V³)','O(E log V)'],2,'Three vertex loops.'],['Which loop must be outermost in Floyd-Warshall?',['i','j','k','Any'],2,'k represents allowed intermediate vertices.']]},
{id:'hashing',title:'Hashing & Hash Tables',group:'Algorithms',time:8,icon:'#',priority:true,desc:'Count, membership, first unique, pair sum, prefix sums and collisions.',notes:[
['Hashing','Hash function maps key to bucket. Collision means different keys share bucket. Chaining stores multiple per bucket; open addressing probes another slot. Load factor α=size/capacity. Rehash when needed.'],
['HashMap vs HashSet','Map stores unique keys→values; Set stores unique elements. Expected O(1) get/put/contains; collisions can degrade. LinkedHashMap preserves insertion order; TreeMap sorts keys O(log n).'],
['Frequency pattern','map.put(x,map.getOrDefault(x,0)+1); scan original order for first non-repeated; decrement frequency when matching. Map keySet order unspecified unless ordered implementation.'],
['Pair sum','Scan once, check complement k−x in previously seen set; then add x (prevents using same index). Count pairs via frequencies: count += previous occurrences of complement; then update.'],
['Kth distinct / majority','A distinct element here means frequency exactly 1 (check statement). Iterate original order and decrease k ONLY when freq==1. Majority >n/2; Boyer-Moore candidate plus verify if not guaranteed.'],
['Longest consecutive','Set all values; begin only when x−1 absent; walk x+1… until missing. O(n) expected (consider integer boundary).'],
['Prefix sums with map','For subarray sum k: count previous prefix sums = current−k; seed map(0,1). Longest zero-sum: store first index of prefix sum; repeated prefix yields zero-sum length.'],
['Divisibility and winner','Remainder pair counts: normalized remainder (x%k+k)%k, must match k−r; r=0 and k/2 (even k) need even counts. Winner election: compare frequencies and apply stated tie break.'],
['LRU','HashMap key→node + doubly linked list for O(1) get/put; move accessed node to head, evict tail. LinkedHashMap accessOrder=true is a simpler implementation.']
],codes:[['Frequency / first unique / kth distinct',`Map<Integer,Integer> m=new HashMap<>();
for(int x:a)m.put(x,m.getOrDefault(x,0)+1);
for(int x:a)
 if(m.get(x)==1 && --k==0)return x;
return -1;`],['Pair sum count',`Map<Integer,Integer> m=new HashMap<>();
long count=0;
for(int x:a){
 count+=m.getOrDefault(k-x,0);
 m.put(x,m.getOrDefault(x,0)+1);
}
return count;`],['Count subarrays with sum K',`Map<Long,Integer> m=new HashMap<>();
m.put(0L,1);long sum=0,ans=0;
for(int x:a){
 sum+=x;ans+=m.getOrDefault(sum-k,0);
 m.put(sum,m.getOrDefault(sum,0)+1);
}
return ans;`],['Longest zero-sum subarray',`Map<Long,Integer> first=new HashMap<>();
first.put(0L,-1);
long s=0;int best=0;
for(int i=0;i<a.length;i++){
 s+=a[i];
 if(first.containsKey(s)) best=Math.max(best,i-first.get(s));
 else first.put(s,i);
}
return best;`]],mistakes:[['Early return','return false only AFTER entire loop checks all candidates.'],['Same-index pair','Check complement before adding current element to set.'],['Kth distinct','Decrement k only when frequency is 1; do not loop while k>0 within each key.'],['Duplicates','HashSet loses frequency; pair-count with map, not set.'],['Empty prefix','Seed 0→1 for count or 0→−1 for longest, to include subarrays from index 0.']],quiz:[['Which collection preserves insertion order of map keys?',['HashMap','TreeMap','LinkedHashMap','PriorityQueue'],2,'LinkedHashMap keeps insertion order by default.'],['Why check complement before adding x?',['Avoid same index being reused','Sort the array','Faster heap','Avoid all duplicates'],0,'x+x=k requires two separate occurrences.'],['Subarray sum k requires previous prefix…',['sum+k','sum−k','k−sum','k'],1,'sum−previous=k.']]},
{id:'dp',title:'Dynamic Programming',group:'Algorithms',time:8,icon:'▥',priority:false,desc:'Memoization, tabulation, knapsack, subset sum, LCS, matrix chain.',notes:[
['DP vs recursion','Overlapping subproblems + optimal substructure. Memoization caches recursive calls; tabulation builds smaller states first. Define state, transition, base, answer.'],
['Ways to cover distance','If steps 1,2,3 allowed: dp[0]=1; dp[i]=sum dp[i−step] for valid indices. Different allowed steps change recurrence.'],
['Minimum cost path','dp[i][j]=cost[i][j]+min(allowed predecessor cells). Initialise start and borders; use INF for unavailable. Check whether diagonal movement allowed.'],
['LCS','dp[i][j] = length for prefixes of sizes i,j. Match -> 1+dp[i−1][j−1]; otherwise max(dp[i−1][j],dp[i][j−1]). O(mn).'],
['Subset sum & 0/1 knapsack','Choose/skip each item once. Subset sum boolean dp[s]|=dp[s−x]. Knapsack max dp[w],dp[w−wt]+val. Iterate capacity descending for 0/1; ascending for unbounded.'],
['Matrix chain','dp[i][j] minimum multiplication operations. Try every split k: dp[i][k]+dp[k+1][j]+p[i−1]*p[k]*p[j]. O(n³), space O(n²). Matrix product dimensions p[i−1]×p[i].']
],codes:[['0/1 knapsack',`int[] dp=new int[W+1];
for(int i=0;i<wt.length;i++)
 for(int w=W;w>=wt[i];w--)
  dp[w]=Math.max(dp[w],dp[w-wt[i]]+val[i]);
return dp[W];`],['Subset sum',`boolean[] dp=new boolean[target+1];dp[0]=true;
for(int x:a) // nonnegative elements
 for(int s=target;s>=x;s--)dp[s]|=dp[s-x];
return dp[target];`],['Longest common subsequence',`int[][] dp=new int[a.length()+1][b.length()+1];
for(int i=1;i<=a.length();i++)
 for(int j=1;j<=b.length();j++)
  if(a.charAt(i-1)==b.charAt(j-1))
   dp[i][j]=1+dp[i-1][j-1];
  else dp[i][j]=Math.max(dp[i-1][j],dp[i][j-1]);
return dp[a.length()][b.length()];`]],mistakes:[['Direction of 0/1 update','Descending capacity ensures an item is not used multiple times.'],['Base state','One way to make zero/empty subset: dp[0]=true or 1, depending on state.'],['LCS indices','String char index is i−1 when dp indexes prefix lengths.'],['Subsequence vs substring','LCS can skip characters; longest common substring requires contiguous matches.']],quiz:[['0/1 knapsack: 1D capacity loop direction?',['Ascending','Descending','Random','None'],1,'Descending prevents reuse in same item iteration.'],['LCS recurrence on mismatch?',['1+diagonal','max(top,left)','min(top,left)','0'],1,'Skip one character from either prefix.']]},
{id:'greedy',title:'Greedy & Intervals',group:'Algorithms',time:8,icon:'◆',priority:false,desc:'Activity selection, fractional knapsack, job sequencing, interval merges.',notes:[
['Greedy idea','Take locally optimal choice when problem has greedy-choice property. Not automatically optimal for all problems; 0/1 knapsack requires DP in general.'],
['Fractional knapsack','Sort by value/weight descending; take full items until remaining capacity insufficient, take fraction. Use double ratio, positive weights. O(n log n).'],
['Activity / interval selection','Sort by end ascending; select if next start>=last end (or strict if endpoints cannot touch). For minimum removals: n−max nonoverlapping.'],
['Merge intervals','Sort by start; extend current end when next start<=end; else output current and start new. Minimum arrows to burst closed intervals: choose earliest end, new arrow when start>end.'],
['Job sequencing with deadlines','Sort jobs profit descending; schedule each positive-profit job in latest available slot <= deadline, respecting unit durations. Use max deadline bounded by jobs or available days.'],
['Minimum waits & lateness','Minimise total waiting with shortest processing time first. Minimise maximum lateness via earliest deadline first, when all jobs available and nonpreemptive.'],
['Other assignment patterns','Distribute cookies: sort both arrays, give smallest sufficient cookie. Max items budget: buy cheapest first. Min notes greedy works for canonical currency denominations, not arbitrary coins. Maximum guests: sweep arrivals and departures; decide tie timing from question.']
],codes:[['Activity selection',`Arrays.sort(intervals,(a,b)->Integer.compare(a[1],b[1]));
int count=0,end=Integer.MIN_VALUE;
for(int[] x:intervals)
 if(x[0]>=end){count++;end=x[1];}`],['Merge intervals',`Arrays.sort(a,(x,y)->Integer.compare(x[0],y[0]));
List<int[]> out=new ArrayList<>();
for(int[] x:a){
 if(out.isEmpty()||x[0]>out.get(out.size()-1)[1])
  out.add(x.clone());
 else{
  int[] last=out.get(out.size()-1);
  last[1]=Math.max(last[1],x[1]);
 }
}`],['Job sequencing core',`Arrays.sort(jobs,(a,b)->Integer.compare(b.profit,a.profit));
boolean[] used=new boolean[maxDeadline+1];
long profit=0;
for(Job j:jobs)
 for(int d=Math.min(j.deadline,maxDeadline);d>=1;d--)
  if(!used[d]){used[d]=true;profit+=j.profit;break;}`]],mistakes:[['Wrong sort key','Activity selection end-time, merge intervals start-time, job sequencing profit, fractional value/weight.'],['Integer division','Cast ratio to double before division for fractional knapsack.'],['Boundary interpretation','For closed interval arrow problem touching endpoints can share an arrow; meeting selection depends on wording.'],['Wrong strategy','Greedy by value/weight does not generally solve 0/1 knapsack.']],quiz:[['Optimal activity selection orders activities by…',['Earliest start','Earliest finish','Maximum duration','Highest index'],1,'Earliest finish leaves the most time.'],['Fractional knapsack chooses by…',['Lowest weight alone','Highest value alone','Value/weight descending','Value/weight ascending'],2,'Maximum value density first.']]}
];
const api = [
['Java array','int[] a = new int[n];','a.length · a[i] · Arrays.sort(a) · Arrays.fill(a,x) · Arrays.copyOf(a,n) · Arrays.equals(a,b) · Arrays.binarySearch(a,x) (sorted) · Arrays.toString(a)'],
['String / StringBuilder','String s = "abc"; StringBuilder sb = new StringBuilder();','s.length() · s.charAt(i) · s.substring(l,r) · s.indexOf(x) · s.contains(x) · s.equals(t) · s.compareTo(t) · s.toCharArray() · s.split("\\\\s+") · s.trim() · sb.append(x) · sb.reverse() · sb.deleteCharAt(i) · sb.setCharAt(i,c) · sb.toString()'],
['ArrayList','List<Integer> list = new ArrayList<>();','add(x) · add(i,x) · get(i) · set(i,x) · remove(i) · remove(Integer.valueOf(x)) · contains(x) · indexOf(x) · size() · isEmpty() · clear() · Collections.sort(list) · Collections.reverse(list)'],
['LinkedList','LinkedList<Integer> list = new LinkedList<>();','addFirst(x) · addLast(x) · getFirst() · getLast() · removeFirst() · removeLast() · pollFirst() · pollLast() · peekFirst() · peekLast() · size() · get(i) (O(n))'],
['Stack','Stack<Integer> st = new Stack<>();','push(x) · pop() · peek() · isEmpty() / empty() · size() · search(x) (1-based from top; −1 absent)'],
['ArrayDeque as stack','Deque<Integer> st = new ArrayDeque<>();','push(x) · pop() · peek() · isEmpty() · size() · clear() (null elements prohibited)'],
['Queue','Queue<Integer> q = new ArrayDeque<>();','offer(x) / add(x) · poll() / remove() · peek() / element() · size() · isEmpty() · contains(x) · clear() (poll, peek return null on empty; remove, element throw)'],
['Deque','Deque<Integer> d = new ArrayDeque<>();','addFirst(x) · addLast(x) · offerFirst(x) · offerLast(x) · pollFirst() · pollLast() · removeFirst() · removeLast() · peekFirst() · peekLast() · getFirst() · getLast() · size() · isEmpty()'],
['PriorityQueue / heap','PriorityQueue<Integer> pq = new PriorityQueue<>();','offer(x) · add(x) · poll() · peek() · size() · isEmpty() · addAll(list) · remove(x) (O(n)) · new PriorityQueue<>(Collections.reverseOrder()) for max heap · comparator (a,b)->Integer.compare(a,b)'],
['HashMap','Map<Integer,Integer> map = new HashMap<>();','put(k,v) · get(k) · getOrDefault(k,default) · containsKey(k) · containsValue(v) · remove(k) · keySet() · values() · entrySet() · putIfAbsent(k,v) · merge(k,1,Integer::sum) · size() · isEmpty() · clear()'],
['HashSet','Set<Integer> set = new HashSet<>();','add(x) · contains(x) · remove(x) · size() · isEmpty() · clear() · addAll(other) (union) · retainAll(other) (intersection) · removeAll(other) (difference)'],
['TreeSet / TreeMap','TreeSet<Integer> t = new TreeSet<>(); TreeMap<Integer,Integer> m = new TreeMap<>();','TreeSet: first() · last() · floor(x) · ceiling(x) · lower(x) · higher(x) · pollFirst() · pollLast() · add(x) · remove(x); TreeMap: firstKey() · lastKey() · floorKey(k) · ceilingKey(k) · put(k,v) · get(k)'],
['LinkedHashMap / LinkedHashSet','Map<Integer,Integer> m = new LinkedHashMap<>(); Set<Integer> s = new LinkedHashSet<>();','Same basic methods as HashMap/HashSet; preserves insertion order. LinkedHashMap constructor (capacity,loadFactor,true) uses access order for LRU.'],
['Binary tree / BST (custom Node)','class Node { int data; Node left,right; Node(int d){data=d;} }','insert(root,x) · search(root,x) · delete(root,x) · inorder(root) · preorder(root) · postorder(root) · height(root) · count(root) · min/max(root) · levelOrder(root) — implement these methods yourself.'],
['Graph adjacency list','List<List<Integer>> adj = new ArrayList<>();','adj.add(new ArrayList<>()) per vertex · adj.get(u).add(v) · adj.get(u).remove(Integer.valueOf(v)) · adj.get(u).contains(v) · adj.get(u).size() (outdegree) · BFS/DFS implemented manually.']
];
const complexity = [
['Array','O(1)','O(n)','O(n)','O(n)','Index direct; insert shifts'],
['ArrayList','O(1)','O(n)','O(n)','O(n)','Append amortized O(1)'],
['Linked list','O(n)','O(n)','O(1)*','O(1)*','*At known node/head/predecessor'],
['Stack / Queue','Top/front O(1)','O(n)','O(1)','O(1)','Amortized for resizable arrays'],
['HashMap / Set','N/A','Expected O(1)','Expected O(1)','Expected O(1)','Worst depends on collisions'],
['Balanced BST','O(log n) key','O(log n)','O(log n)','O(log n)','Ordinary BST worst O(n)'],
['Binary heap','Root O(1)','O(n)','O(log n)','Root O(log n)','Build heap O(n)'],
['Adjacency matrix','Edge O(1)','Neighbours O(V)','Edge O(1)','Edge O(1)','O(V²) space'],
['Adjacency list','Edge O(degree)','Neighbours O(degree)','Edge amort. O(1)','O(degree)','O(V+E) space']
];
// Extra high-yield revision patterns from the course assignments.
topics.find(t=>t.id==='complexity').mistakes.push(
 ['Missing return / uninitialised variable','A non-void Java method must return on every reachable path. Initialize local variables before returning; return a sentinel only after search is complete.'],
 ['Printing extra spaces','Use if(i>0) System.out.print(" "); before printing each element, or StringJoiner. Match the exact expected format.'],
 ['Method and variable spelling','toCharArray() needs parentheses; Java is case-sensitive, so K and k are different variables.']
);
topics.find(t=>t.id==='stack').codes.push(
 ['Infix to postfix (single-character operands)',`String postfix(String s){
 Deque<Character> st=new ArrayDeque<>();
 StringBuilder out=new StringBuilder();
 for(char c:s.toCharArray()){
  if(Character.isWhitespace(c))continue;
  if(Character.isLetterOrDigit(c))out.append(c);
  else if(c=='(')st.push(c);
  else if(c==')'){
   while(st.peek()!='(')out.append(st.pop());
   st.pop();
  }else{
   while(!st.isEmpty()&&st.peek()!='('&&
     (prec(st.peek())>prec(c)||prec(st.peek())==prec(c)&&c!='^'))
     out.append(st.pop());
   st.push(c);
  }
 }
 while(!st.isEmpty())out.append(st.pop());
 return out.toString();
}
int prec(char c){
 if(c=='^')return 3;
 if(c=='*'||c=='/'||c=='%')return 2;
 if(c=='+'||c=='-')return 1;
 return 0;
}
// Assumes a valid input expression. Multi-digit operands
// require tokenisation rather than char-by-char scanning.`],
 ['Prefix evaluation (space-separated)',`String[] tokens=s.trim().split("\\\\s+");
Deque<Integer> st=new ArrayDeque<>();
for(int i=tokens.length-1;i>=0;i--){
 String t=tokens[i];
 if(t.matches("-?\\\\d+"))st.push(Integer.parseInt(t));
 else{
  int a=st.pop(),b=st.pop();
  switch(t){
   case "+":st.push(a+b);break;
   case "-":st.push(a-b);break;
   case "*":st.push(a*b);break;
   case "/":st.push(a/b);break;
  }
 }
}
return st.pop();`],
 ['Minimum stack',`Deque<Integer> st=new ArrayDeque<>();
Deque<Integer> mins=new ArrayDeque<>();
void push(int x){
 st.push(x);
 mins.push(mins.isEmpty()?x:Math.min(x,mins.peek()));
}
int pop(){mins.pop();return st.pop();}
int min(){return mins.peek();}`]
);
topics.find(t=>t.id==='linked').codes.push(['Palindrome using reverse',`Node slow=head,fast=head;
while(fast!=null&&fast.next!=null){
 slow=slow.next;fast=fast.next.next;
}
Node first=head,second=reverse(slow);
while(second!=null){
 if(first.data!=second.data)return false;
 first=first.next;second=second.next;
}
return true;
// If problem requires preserving list, reverse second half back.`]);
topics.find(t=>t.id==='bst').codes.push(['Kth smallest iterative inorder',`Deque<Node> st=new ArrayDeque<>();
Node c=root;
while(c!=null||!st.isEmpty()){
 while(c!=null){st.push(c);c=c.left;}
 c=st.pop();
 if(--k==0)return c.data;
 c=c.right;
}
return -1; // adapt sentinel as required`]);
topics.find(t=>t.id==='sorting').codes.push(['Search rotated sorted array (distinct keys)',`int lo=0,hi=a.length-1;
while(lo<=hi){
 int m=lo+(hi-lo)/2;
 if(a[m]==target)return m;
 if(a[lo]<=a[m]){
  if(a[lo]<=target&&target<a[m])hi=m-1;
  else lo=m+1;
 }else{
  if(a[m]<target&&target<=a[hi])lo=m+1;
  else hi=m-1;
 }
}
return -1;`]);
topics.find(t=>t.id==='graph').codes.push(['Number of islands (4 directions)',`void flood(char[][] g,int r,int c){
 if(r<0||c<0||r>=g.length||c>=g[0].length||g[r][c]!='1')return;
 g[r][c]='0'; // mark (modifies grid)
 flood(g,r+1,c);flood(g,r-1,c);
 flood(g,r,c+1);flood(g,r,c-1);
}
// For each cell equal to '1', count++ and flood.
// For large grids prefer iterative BFS to avoid call-stack overflow.`]);
topics.find(t=>t.id==='queue').codes.push(['Stack using queue rotation',`Queue<Integer> q=new ArrayDeque<>();
void push(int x){
 int size=q.size();
 q.offer(x);
 for(int i=0;i<size;i++)q.offer(q.poll());
}
int pop(){return q.remove();}
int top(){return q.element();}
// push O(n), pop O(1); uses one queue`]);
