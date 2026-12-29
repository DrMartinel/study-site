// A short exam course in Vietnamese: the points of the answer live in one object, used by the essay and the cheatsheet alike.
// Read it for: lang 'vi' (page words come from assets/ui.vi.js), DE, essay, view 'front', shapes of the course's own.
const DE = {
  duong: { title: 'Đường đi của nước', see: 'nuoc/2', points: ['Mặt Trời làm nước ở biển và hồ bốc hơi', 'Hơi nước lên cao gặp lạnh, ngưng tụ thành mây', 'Giọt nước đủ nặng thì rơi xuống thành mưa', 'Nước theo sông và nước ngầm trở về biển'] },
  nangLuong: { title: 'Vì sao vòng này không dừng', see: 'nuoc/3', points: ['Mặt Trời cấp năng lượng để nước bay lên', 'Trọng lực kéo nước rơi và chảy xuống', 'Tổng lượng nước gần như không đổi'] },
};
const N = { bien: { x: 0, y: 100, shape: 'bien', label: 'biển' }, hoi: { x: 0, y: 0, shape: 'cloud', label: 'hơi nước' }, may: { x: 100, y: 0, shape: 'cloud', label: 'mây' }, nui: { x: 100, y: 100, shape: 'nui', label: 'đất liền' } };
const L = { boc: { from: 'bien', to: 'hoi', label: 'bốc hơi' }, ngung: { from: 'hoi', to: 'may', label: 'ngưng tụ' }, mua: { from: 'may', to: 'nui', label: 'mưa' }, song: { from: 'nui', to: 'bien', label: 'sông, nước ngầm' } };
const canh = (links, o = {}, flows = []) => ({ view: 'front', nodes: Object.fromEntries(Object.entries(N).map(([k, n]) => [k, { ...n, ...o[k] }])), links: links.map(k => L[k]), flows });
const vong = [{ path: ['bien', 'hoi', 'may', 'nui', 'bien'], rate: 1, kind: 'main' }];
export default {
  id: 'vong-tuan-hoan-nuoc', title: 'Vòng tuần hoàn của nước', lang: 'vi', theme: 'grove', look: 'light',
  design: { why: 'Nước đi một vòng khép kín giữa trời và đất, nên hình nhìn thẳng: trên là trời, dưới là đất. Biển và núi được vẽ riêng để nhìn là nhận ra. Nền sáng vì phải đọc và viết lâu.', type: 'sans', ground: 'plain', mark: 'leaf' },
  description: 'Hiểu vì sao có mưa, rồi tự viết lại câu trả lời cho tới khi đủ ý.',
  shapes: {
    bien: { w: 62, d: 16, draw: p => p.box(-32, -36, 0, 64, 72, 14) + [-14, 4, 20].map(u => p.line([[u, -24, 14], [u + 5, -12, 14], [u, 0, 14], [u + 5, 12, 14], [u, 24, 14]])).join('') },
    nui: { w: 58, d: 62, draw: p => p.box(-30, -34, 0, 60, 68, 8) + p.poly([[0, -26, 8], [-18, 2, 8], [0, 4, 64]], p.left) + p.poly([[-18, 2, 8], [16, 26, 8], [0, 4, 64]], p.right) },
  },
  curriculum: {
    learner: 'Học sinh sắp kiểm tra tự luận. Mười phút học, mười phút viết.',
    outcomes: [{ text: 'Viết đủ ý câu hỏi về vòng tuần hoàn của nước', evidence: ['viet'] }, { text: 'Giải thích một tình huống mưa hoặc hạn', evidence: ['nhanh', 'nuoc/3'] }],
    ideas: {
      hoi: { name: 'Hơi nước không nhìn thấy, mây là giọt nước', wrong: 'Mây là hơi nước' },
      mua: { name: 'Mưa rơi khi giọt nước đủ nặng', needs: ['hoi'], wrong: 'Mưa rơi vì mây va vào nhau' },
      vong: { name: 'Nước đi một vòng, không mất đi', needs: ['mua'], wrong: 'Nước bốc hơi là mất' },
    },
    capstone: { planned: 'Giải thích vì sao phá rừng đầu nguồn làm lũ đến nhanh hơn' },
  },
  modules: [{ id: 'nuoc', title: 'Nước trên Trái Đất', lessons: [{
    id: 'nuoc', teaches: ['hoi', 'mua', 'vong'], title: 'Một giọt nước đi đâu?', summary: 'Theo một giọt nước từ biển lên trời, xuống núi rồi trở về.', minutes: 7, legend: { main: 'nước' },
    metrics: { dang: 'Nước đang ở dạng', luc: 'Nhờ đâu mà đi' },
    goals: [{ text: 'Mây là gì', step: 2 }, { text: 'Vì sao vòng này không dừng', step: 4 }],
    steps: [
      { short: 'Mưa mãi không hết', chapter: 'problem', pic: { role: 'place', say: 'Nước có ở biển, trong không khí, trên mây và trên đất liền.' }, title: 'Mưa hoài, sao trời không hết nước?', body: ['Mỗi năm mưa trút xuống một lượng nước khổng lồ. Bầu trời không có kho chứa nào lớn như vậy, nên nước phải được đưa lên lại.'], metrics: { dang: 'lỏng', luc: '–' }, scene: canh([]) },
      { short: 'Bay lên', chapter: 'technique', pic: { role: 'mechanism', say: 'Nước bay lên từ biển rồi tụ lại thành mây.' }, title: 'Nước bay lên rồi thành mây', body: ['Nắng làm nước ở mặt biển <b>bốc hơi</b>. Hơi nước không nhìn thấy được.', 'Lên cao, không khí lạnh hơn, hơi nước <b>ngưng tụ</b> thành những giọt nhỏ li ti. Đó là mây.'], metrics: { dang: 'lỏng', luc: '–' }, scene: canh(['boc', 'ngung']), play: [
        { say: 'Mặt Trời làm nóng mặt biển, nước bốc hơi.', send: [{ path: ['bien', 'hoi'] }], metrics: { dang: 'hơi', luc: 'Mặt Trời' }, with: { nodes: { hoi: { tone: 'accent' } } } },
        { say: 'Lên cao gặp lạnh, hơi nước thành giọt: mây hình thành.', send: [{ path: ['hoi', 'may'] }], metrics: { dang: 'giọt nhỏ', luc: 'khí lạnh' }, with: { nodes: { hoi: { tone: undefined }, may: { tone: 'accent' } } } },
      ] },
      { short: 'Rơi xuống', chapter: 'yourturn', pic: { role: 'mechanism', say: 'Nước từ mây rơi xuống đất liền.' }, title: 'Giọt nước lớn dần rồi rơi', body: ['Các giọt nhỏ nhập vào nhau, lớn dần. Khi không khí không giữ nổi nữa, chúng rơi xuống thành mưa.'], predict: { idea: 'mua', q: 'Vì sao trời có mây mà vẫn chưa mưa?', options: ['Vì các đám mây chưa va vào nhau', 'Vì giọt nước còn quá nhỏ và nhẹ', 'Vì mây vẫn còn là hơi nước'], answer: 1, why: 'Giọt nhỏ được luồng khí nâng lên. Phải lớn thêm thì mới rơi.' }, metrics: { dang: 'giọt lớn', luc: 'trọng lực' }, scene: canh(['boc', 'ngung', 'mua'], { may: { tone: 'accent' } }, [{ path: ['may', 'nui'], rate: 2, kind: 'main' }]) },
      { short: 'Khép vòng', chapter: 'insight', pic: { role: 'mechanism', say: 'Nước chảy về biển, và vòng lại bắt đầu.' }, title: 'Nước về biển và đi lại từ đầu', body: ['Một phần mưa chảy theo sông, một phần ngấm xuống đất rồi cũng ra biển. Lượng nước gần như không đổi, chỉ chỗ ở và dạng của nó thay đổi.'], callout: { kind: 'idea', text: 'Mặt Trời đưa nước lên, trọng lực kéo nước xuống. Còn hai thứ đó thì vòng này còn quay.' }, metrics: { dang: 'đủ ba dạng', luc: 'Mặt Trời, trọng lực' }, scene: canh(['boc', 'ngung', 'mua', 'song'], {}, vong) },
      { short: 'Khi vòng lệch', chapter: 'tradeoff', pic: { role: 'mechanism', say: 'Đồi trọc không giữ được nước, nước chảy thẳng về biển.' }, title: 'Mất rừng, nước về biển quá nhanh', body: ['Rễ cây và lớp lá giữ nước lại để nó ngấm dần. Đồi trọc không giữ được: nước đổ thẳng ra sông, lũ lên nhanh, mùa khô lại thiếu nước.'], metrics: { dang: 'lỏng', luc: 'trọng lực' }, scene: canh(['boc', 'ngung', 'mua', 'song'], { nui: { tone: 'bad', tag: 'đồi trọc', tagTone: 'bad' } }, [{ path: ['may', 'nui', 'bien'], rate: 4, speed: 1.6, kind: 'main' }]) },
      { short: 'Ghi nhớ', chapter: 'recap', pic: { role: 'none' }, title: 'Điều cần giữ lại', takeaways: ['Mây là <b>giọt nước</b>, không phải hơi nước.', 'Mưa rơi khi giọt nước <b>đủ nặng</b>.', '<b>Mặt Trời</b> đưa lên, <b>trọng lực</b> kéo xuống.'], metrics: { dang: 'đủ ba dạng', luc: 'Mặt Trời, trọng lực' }, scene: canh(['boc', 'ngung', 'mua', 'song'], {}, vong) },
    ],
  }] }],
  practice: [
    { id: 'viet', kind: 'essay', idea: ['hoi', 'mua', 'vong'], title: 'Viết dàn ý', blurb: 'Viết từ trí nhớ, rồi tự chấm từng ý.', minutes: 10, ask: 'Trình bày vòng tuần hoàn của nước và giải thích vì sao nó không dừng.', parts: Object.values(DE), see: 'nuoc/4' },
    { id: 'nhanh', kind: 'quiz', title: 'Kiểm tra nhanh', blurb: 'Ba câu, không nhìn lại bài.', minutes: 2, questions: [
      { idea: 'hoi', q: 'Ta nhìn thấy gì khi nhìn một đám mây?', options: ['Rất nhiều hơi nước bay lên', 'Những giọt nước nhỏ', 'Khói và bụi ở trên cao'], answer: 1, why: 'Hơi nước trong suốt. Thứ ta thấy là hơi đã ngưng tụ.', see: 'nuoc/2' },
      { idea: 'mua', q: 'Điều gì làm giọt nước trong mây rơi xuống?', options: ['Nó lớn và nặng dần lên', 'Hai đám mây va mạnh vào nhau', 'Gió đẩy nó xuống mặt đất'], answer: 0, why: 'Khi luồng khí không nâng nổi nữa thì giọt nước rơi.', see: 'nuoc/3' },
      { idea: 'vong', q: 'Vũng nước trên sân khô đi. Nước đã đi đâu?', options: ['Nó biến mất hoàn toàn', 'Nó chỉ ngấm hết xuống lòng đất', 'Nó bay vào không khí và ngấm một phần'], answer: 2, why: 'Nước đổi chỗ và đổi dạng, không mất đi.', see: 'nuoc/4' },
    ] },
  ],
  sheet: [{ title: 'Dàn ý', cards: Object.values(DE).map(p => ({ title: p.title, list: p.points, see: p.see })) }],
};
