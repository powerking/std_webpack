console.log('Heavy module loaded with prefetch!');

export default function heavy() {
  console.log('This is a heavy module that was prefetched');
  alert('Heavy module executed!');
}
