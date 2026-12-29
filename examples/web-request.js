// A conversation between machines: real objects on the stage, a log that fills message by message, and the same play as a sequence.
// Read it for: shape, board with cols (docked), also: 'sequence', a seq scene, the line drawing look.
const net = (o = {}) => ({ nodes: { me: { x: 4, y: 58, shape: 'laptop', label: 'your laptop', sub: '192.168.1.20' }, home: { x: 36, y: 58, shape: 'router', label: 'home router' }, dns: { x: 66, y: 8, shape: 'rack', label: 'resolver', sub: 'names to numbers' }, shop: { x: 96, y: 72, shape: 'rack', label: 'shop.test', sub: '203.0.113.7' }, ...o }, links: [{ from: 'me', to: 'home' }, { from: 'home', to: 'dns' }, { from: 'home', to: 'shop' }] });
const LEGEND = { main: 'asks', ok: 'answers' }, dns = ['me', 'home', 'dns'], shop = ['me', 'home', 'shop'], back = p => [...p].reverse();
export default {
  id: 'web-request', title: 'Opening a page', lang: 'en', theme: 'harbor', look: 'light',
  design: { why: 'The subject is who says what to whom, and in which order. So the stage holds the machines, the log keeps every message in view, and the same play can be read as a sequence. Line drawings and condensed letters suit a technical diagram.', type: 'condensed', blocks: 'line', corners: 'square', board: 'dock', mark: 'globe' },
  description: 'Everything your laptop says, and hears, before a web page can appear.',
  curriculum: {
    learner: 'Uses the web, has never looked underneath. Ten minutes.',
    outcomes: [{ text: 'Put the messages of a page load in order', evidence: ['order', 'load/2'] }, { text: 'Work out the wait from the distance', evidence: ['order'] }],
    ideas: {
      name: { name: 'A name must become a number first', wrong: 'The laptop sends the request straight to the name' },
      hello: { name: 'Both sides agree to talk before anything is asked', needs: ['name'], wrong: 'The first message is already the request' },
      trips: { name: 'The wait is round trips, not size', needs: ['hello'], wrong: 'A slow page means a big page' },
    },
    capstone: { planned: 'Explain why the second page of a shop opens faster than the first' },
  },
  modules: [{ id: 'web', title: 'The web', lessons: [{
    id: 'load', teaches: ['name', 'hello', 'trips'], title: 'Before the page appears', summary: 'Three conversations happen before the first word of the page arrives.', minutes: 7, legend: LEGEND,
    metrics: { trips: 'Round trips', wait: 'Waiting so far' },
    goals: [{ text: 'Why a name is not enough', step: 2 }, { text: 'Where the waiting comes from', step: 5 }],
    steps: [
      { short: 'You press Enter', chapter: 'problem', pic: { role: 'place', say: 'Between your laptop and the shop stand a router and a resolver.' }, title: 'You type a name. The network wants a number', body: ['You ask for shop.test. Nothing between you and the shop can carry a message to a name: every message needs an address such as 203.0.113.7.'], metrics: { trips: 0, wait: '0 ms' }, scene: net(), board: { title: 'Messages', cols: ['No.', 'From', 'To', 'It says'], rows: [], empty: 'Nothing has been sent yet.' } },
      { short: 'Find the number', chapter: 'technique', pic: { role: 'mechanism', say: 'The laptop asks the resolver first, and gets a number back.' }, title: 'Ask a resolver for the address', body: ['Your laptop knows one resolver, a machine that looks names up. It asks, and gets the shop’s address back.', 'The answer is kept for a while, so the next page skips this.'], predict: { idea: 'name', q: 'What does your laptop send first?', options: ['A request for the page, to the shop', 'A question about the name, to a resolver', 'A hello to the shop'], answer: 1, why: 'Without an address there is nowhere to send the other two.' }, metrics: { trips: 0, wait: '0 ms' }, scene: { ...net(), flows: [] }, also: 'sequence', play: [
        { say: 'Your laptop asks the resolver where shop.test is.', send: [{ path: dns, label: 'shop.test?' }], board: [[1, 'laptop', 'resolver', 'Where is shop.test?']] },
        { say: 'The resolver sends the address back.', send: [{ path: back(dns), label: '203.0.113.7', kind: 'ok' }], metrics: { trips: 1, wait: '20 ms' }, board: [[2, 'resolver', 'laptop', 'It is 203.0.113.7']] },
      ] },
      { short: 'Say hello', chapter: 'technique', pic: { role: 'mechanism', say: 'Three short messages pass before any page is asked for.' }, title: 'Both sides check that the other is there', body: ['Messages can get lost, so the two sides first agree to talk and start counting what they send. This is the TCP handshake.', 'A secure page adds one more exchange to agree on keys, left out here.'], metrics: { trips: 1, wait: '20 ms' }, scene: { ...net(), flows: [] }, also: 'sequence', play: [
        { say: 'Your laptop asks to open a connection.', send: [{ path: shop, label: 'SYN' }], board: [[3, 'laptop', 'shop.test', 'SYN: can we talk?']] },
        { say: 'The shop agrees, and asks the same.', send: [{ path: back(shop), label: 'SYN-ACK', kind: 'ok' }], metrics: { trips: 2, wait: '120 ms' }, board: [[4, 'shop.test', 'laptop', 'SYN-ACK: yes, can you hear me?']] },
        { say: 'Your laptop confirms. The connection is open.', send: [{ path: shop, label: 'ACK' }], board: [[5, 'laptop', 'shop.test', 'ACK: I can']] },
      ] },
      { short: 'Ask for the page', chapter: 'solution', pic: { role: 'mechanism', say: 'The page is asked for last, and comes back in one reply.' }, title: 'Only now the real question', body: ['The request travels right behind the last hello, so it costs one more round trip.'], metrics: { trips: 2, wait: '120 ms' }, scene: { ...net(), flows: [] }, also: 'sequence', play: [
        { say: 'Your laptop asks for the front page.', send: [{ path: shop, label: 'GET /' }], board: [[6, 'laptop', 'shop.test', 'GET /']] },
        { say: 'The shop answers with the page.', send: [{ path: back(shop), label: '200 OK', kind: 'ok' }], metrics: { trips: 3, wait: '220 ms' }, board: [[7, 'shop.test', 'laptop', '200 OK, and the page']] },
      ] },
      { short: 'Move the shop', chapter: 'tradeoff', pic: { role: 'amount', say: 'Saying hello costs as much waiting as asking for the page.' }, title: 'Distance is paid once for every round trip', body: ['Slide the shop further away. The page has not grown, yet the wait has: each round trip to the shop pays the distance again.'], metrics: { trips: 3, wait: '220 ms' }, explore: { inputs: [{ id: 'ms', label: 'One round trip to the shop', min: 10, max: 300, step: 10, value: 100, unit: ' ms' }], run: ({ ms }) => ({ metrics: { trips: 3, wait: [`${20 + 2 * ms} ms`, 20 + 2 * ms > 300 ? 'bad' : 'good'] }, scene: { bars: { title: 'Where the wait goes, in ms', items: [{ label: 'Find the number', value: 20 }, { label: 'Say hello', value: ms, tone: 'warn' }, { label: 'Ask for the page', value: ms, tone: 'warn' }] } } }) }, scene: { bars: { title: 'Where the wait goes, in ms', items: [{ label: 'Find the number', value: 20 }, { label: 'Say hello', value: 100, tone: 'warn' }, { label: 'Ask for the page', value: 100, tone: 'warn' }] } } },
      { short: 'Recap', chapter: 'recap', pic: { role: 'amount', say: 'One page took three round trips.' }, title: 'What to keep', takeaways: ['First the <b>name</b>, then the <b>hello</b>, then the <b>request</b>.', 'Three round trips pass before the page arrives.', 'A far server feels slow because the distance is paid <b>each time</b>.'], metrics: { trips: 3, wait: '220 ms' }, scene: { seq: { who: ['laptop', 'resolver', 'shop.test'], msgs: [[0, 1, 'shop.test?'], [1, 0, '203.0.113.7', 'ok'], [0, 2, 'SYN'], [2, 0, 'SYN-ACK', 'ok'], [0, 2, 'ACK, GET /'], [2, 0, '200 OK', 'ok']] } } },
    ],
  }] }],
  practice: [{ id: 'order', kind: 'quiz', title: 'Put it in order', blurb: 'Three questions from memory.', minutes: 2, questions: [
    { idea: 'name', q: 'The resolver is down and you open a shop you have never visited. What happens?', options: ['The page loads, only more slowly', 'Nothing is sent to the shop at all', 'The shop answers without a name'], answer: 1, why: 'With no address, your laptop has nowhere to send the first hello.', see: 'load/2' },
    { idea: 'hello', q: 'Which message reaches the shop first?', options: ['GET /', 'SYN', 'The address 203.0.113.7'], answer: 1, why: 'The connection is opened before anything is asked.', see: 'load/3' },
    { idea: 'trips', q: 'A round trip to the shop takes 200 ms, and finding its address 20 ms. When does the page arrive?', options: ['After 220 ms', 'After 420 ms', 'After 620 ms'], answer: 1, why: '20 for the address, 200 for the hello, 200 for the request.', see: 'load/5' },
  ] }],
  sheet: [{ title: 'A page load', cards: [{ title: 'The order', list: ['Name to address', 'SYN, SYN-ACK, ACK', 'GET, 200 OK'], see: 'load/4' }, { title: 'The wait', text: 'One trip to the resolver and two to the shop.', see: 'load/5' }] }],
};
