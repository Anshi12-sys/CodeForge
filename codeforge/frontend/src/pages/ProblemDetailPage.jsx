import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Tag, Building2, ChevronRight, Lightbulb, BookOpen, Code2 } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import MarkdownRenderer from '../components/MarkdownRenderer'

const MOCK_EDITORIALS = {
  'two-sum': `
## Approach 1: Brute Force
The simplest approach is to check every possible pair of numbers in the array. We can use two nested loops to iterate through all pairs and see if their sum equals the target.
* **Time Complexity:** $O(n^2)$
* **Space Complexity:** $O(1)$

## Approach 2: One-pass Hash Table (Optimal)
We can use a hash map to store the numbers we've seen so far and their indices. As we iterate through the array, for each number \`nums[i]\`, we calculate its complement \`target - nums[i]\`. If the complement exists in our hash map, we found our pair!
* **Time Complexity:** $O(n)$
* **Space Complexity:** $O(n)$

### Code Solutions

#### Python 3
\`\`\`python
class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        numMap = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in numMap:
                return [numMap[complement], i]
            numMap[num] = i
        return []
\`\`\`

#### Java
\`\`\`java
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> numMap = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (numMap.containsKey(complement)) {
                return new int[] { numMap.get(complement), i };
            }
            numMap.put(nums[i], i);
        }
        return new int[]{};
    }
}
\`\`\`

#### C++
\`\`\`cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> numMap;
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            if (numMap.count(complement)) {
                return {numMap[complement], i};
            }
            numMap[nums[i]] = i;
        }
        return {};
    }
};
\`\`\`

#### JavaScript
\`\`\`javascript
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const numMap = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (numMap.has(complement)) {
            return [numMap.get(complement), i];
        }
        numMap.set(nums[i], i);
    }
    return [];
};
\`\`\`
  `,
  'add-two-numbers': `
## Approach: Elementary Math
Keep track of the carry using a variable and simulate digit-by-digit addition starting from the head of list, which contains the least-significant digit.
* **Time Complexity:** $O(\\max(m, n))$
* **Space Complexity:** $O(\\max(m, n))$

### Code Solutions

#### Python 3
\`\`\`python
class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode()
        curr = dummy
        carry = 0
        while l1 or l2 or carry:
            v1 = l1.val if l1 else 0
            v2 = l2.val if l2 else 0
            val = v1 + v2 + carry
            carry = val // 10
            curr.next = ListNode(val % 10)
            curr = curr.next
            l1 = l1.next if l1 else None
            l2 = l2.next if l2 else None
        return dummy.next
\`\`\`

#### Java
\`\`\`java
class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode curr = dummy;
        int carry = 0;
        while (l1 != null || l2 != null || carry != 0) {
            int sum = carry;
            if (l1 != null) { sum += l1.val; l1 = l1.next; }
            if (l2 != null) { sum += l2.val; l2 = l2.next; }
            carry = sum / 10;
            curr.next = new ListNode(sum % 10);
            curr = curr.next;
        }
        return dummy.next;
    }
}
\`\`\`

#### C++
\`\`\`cpp
class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        ListNode* dummy = new ListNode();
        ListNode* curr = dummy;
        int carry = 0;
        while (l1 || l2 || carry) {
            int sum = (l1 ? l1->val : 0) + (l2 ? l2->val : 0) + carry;
            carry = sum / 10;
            curr->next = new ListNode(sum % 10);
            curr = curr->next;
            if (l1) l1 = l1->next;
            if (l2) l2 = l2->next;
        }
        return dummy->next;
    }
};
\`\`\`

#### JavaScript
\`\`\`javascript
var addTwoNumbers = function(l1, l2) {
    let dummy = new ListNode(0);
    let curr = dummy;
    let carry = 0;
    while (l1 || l2 || carry) {
        let sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;
        carry = Math.floor(sum / 10);
        curr.next = new ListNode(sum % 10);
        curr = curr.next;
        if (l1) l1 = l1.next;
        if (l2) l2 = l2.next;
    }
    return dummy.next;
};
\`\`\`
  `
}

const FALLBACK_EDITORIAL = (title) => `
## Optimal Approach for ${title}
We are currently generating the detailed editorial for this problem. Check back later for the full breakdown!

* **Time Complexity:** $O(N)$
* **Space Complexity:** $O(1)$

### Boilerplate Solution Templates

#### Python 3
\`\`\`python
class Solution:
    def solve(self, inputs):
        # Implementation coming soon
        pass
\`\`\`

#### Java
\`\`\`java
class Solution {
    public void solve(Object inputs) {
        // Implementation coming soon
    }
}
\`\`\`

#### C++
\`\`\`cpp
class Solution {
public:
    void solve(auto inputs) {
        // Implementation coming soon
    }
};
\`\`\`

#### JavaScript
\`\`\`javascript
var solve = function(inputs) {
    // Implementation coming soon
};
\`\`\`
`

const PROBLEMS_DB = {
  'two-sum': {
    title: 'Two Sum', difficulty: 'Easy', slug: 'two-sum',
    tags: ['Array', 'Hash Table'], companies: ['Google', 'Amazon', 'Apple'],
    acceptanceRate: 49.2, totalSubmissions: 12400000,
    description: `Given an array of integers \`nums\` and an integer \`target\`, return **indices** of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.`,
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: '' },
    ],
    constraints: ['2 ≤ nums.length ≤ 10⁴', '-10⁹ ≤ nums[i] ≤ 10⁹', 'Only one valid answer exists.'],
    hints: ['A really brute force way would be to search for all possible pairs.', 'Try using a hash map.'],
  },
  'add-two-numbers': {
    title: 'Add Two Numbers', difficulty: 'Medium', slug: 'add-two-numbers',
    tags: ['Linked List', 'Math'], companies: ['Microsoft', 'Amazon'],
    acceptanceRate: 40.1, totalSubmissions: 7800000,
    description: `You are given two **non-empty** linked lists representing two non-negative integers. The digits are stored in **reverse order**, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.

You may assume the two numbers do not contain any leading zero, except the number 0 itself.`,
    examples: [
      { input: 'l1 = [2,4,3], l2 = [5,6,4]', output: '[7,0,8]', explanation: '342 + 465 = 807.' },
      { input: 'l1 = [0], l2 = [0]', output: '[0]', explanation: '' },
    ],
    constraints: ['The number of nodes in each linked list is in the range [1, 100].', '0 <= Node.val <= 9', 'It is guaranteed that the list represents a number that does not have leading zeros.'],
    hints: [],
  },
}

const DIFF_COLORS = { Easy: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10', Medium: 'text-amber-400 border-amber-500/20 bg-amber-500/10', Hard: 'text-red-400 border-red-500/20 bg-red-500/10' }

export default function ProblemDetailPage() {
  const { slug } = useParams()
  const { isDark } = useTheme()
  const [tab, setTab] = useState('description')
  const [hintsShown, setHintsShown] = useState(0)

  const problem = PROBLEMS_DB[slug] || PROBLEMS_DB['two-sum']
  const card = isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'
  const muted = isDark ? 'text-slate-400' : 'text-slate-500'

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Link to="/problems" className={`text-xs ${muted} hover:text-blue-400`}>Problems</Link>
          <ChevronRight className={`w-3 h-3 ${muted}`} />
          <span className="text-xs">{problem.title}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold">{problem.title}</h1>
          <span className={`px-2.5 py-0.5 text-xs font-medium rounded-lg border ${DIFF_COLORS[problem.difficulty]}`}>{problem.difficulty}</span>
        </div>
        <div className={`flex items-center gap-4 text-xs ${muted}`}>
          <span>Acceptance: {problem.acceptanceRate}%</span>
          <span>Submissions: {(problem.totalSubmissions / 1e6).toFixed(1)}M</span>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-xl border mb-6 w-fit ${isDark ? 'bg-[#1e293b] border-white/10' : 'bg-white border-black/10'}`}>
        {['description', 'hints', 'editorial'].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${t === tab ? 'bg-blue-600 text-white' : `${muted} hover:text-white`}`}
          >{t}</button>
        ))}
      </div>

      <div className={`p-6 rounded-2xl border mb-6 ${card}`}>
        {tab === 'description' && (
          <div>
            <p className={`text-sm leading-relaxed whitespace-pre-line mb-5 ${muted}`}>{problem.description}</p>
            {problem.examples.map((ex, i) => (
              <div key={i} className={`p-3 rounded-xl border mb-3 ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                <p className="text-xs font-semibold mb-2">Example {i + 1}</p>
                <div className="font-mono text-xs space-y-1">
                  <p><span className={muted}>Input: </span>{ex.input}</p>
                  <p><span className={muted}>Output: </span>{ex.output}</p>
                  {ex.explanation && <p><span className={muted}>Explanation: </span>{ex.explanation}</p>}
                </div>
              </div>
            ))}
            <div className="mb-4">
              <p className="text-xs font-semibold mb-2">Constraints:</p>
              {problem.constraints.map((c) => <p key={c} className={`text-xs ${muted} flex items-start gap-1.5`}><span className="text-blue-400">•</span>{c}</p>)}
            </div>
            <div className="mb-4">
              <p className="text-xs font-semibold mb-2 flex items-center gap-1"><Tag className="w-3 h-3" /> Tags:</p>
              <div className="flex flex-wrap gap-1.5">
                {problem.tags.map((t) => <span key={t} className={`px-2 py-0.5 text-xs rounded border ${isDark ? 'border-white/10 text-slate-400' : 'border-black/10 text-slate-500'}`}>{t}</span>)}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold mb-2 flex items-center gap-1"><Building2 className="w-3 h-3" /> Companies:</p>
              <div className="flex flex-wrap gap-1.5">
                {problem.companies.map((c) => <span key={c} className={`px-2 py-0.5 text-xs rounded border ${isDark ? 'border-white/10 text-slate-400' : 'border-black/10 text-slate-500'}`}>{c}</span>)}
              </div>
            </div>
          </div>
        )}
        {tab === 'hints' && (
          <div className="space-y-3">
            {problem.hints.slice(0, hintsShown).map((h, i) => (
              <div key={i} className={`p-3 rounded-xl border ${isDark ? 'border-amber-500/20 bg-amber-500/5' : 'border-amber-500/20 bg-amber-50'}`}>
                <p className="text-xs font-semibold text-amber-400 mb-1">Hint {i + 1}</p>
                <p className={`text-xs ${muted}`}>{h}</p>
              </div>
            ))}
            {hintsShown < problem.hints.length && (
              <button onClick={() => setHintsShown(h => h + 1)} className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300">
                <Lightbulb className="w-3.5 h-3.5" /> Show hint {hintsShown + 1}
              </button>
            )}
          </div>
        )}
        {tab === 'editorial' && (
          <div className="pt-2">
            <MarkdownRenderer content={MOCK_EDITORIALS[slug] || FALLBACK_EDITORIAL(problem.title)} />
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <Link
          to={`/editor/${problem.slug}`}
          className="flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-0.5"
        >
          <Code2 className="w-5 h-5" /> Solve This Problem
        </Link>
      </div>
    </div>
  )
}
