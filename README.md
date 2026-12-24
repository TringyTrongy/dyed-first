# Dyed first

A pattern that exists before the cloth does.

**[Slide the threads together](https://tringytrongy.github.io/dyed-first/)** · works on a phone, no install · nothing leaves your device

![Two loose sheets of dyed thread slide together until elephants appear in solid colour, then a second cloth is woven one thread at a time](media/dyed-first.gif)

In double ikat, the upright threads and the sideways threads are both tied and dyed before anyone weaves. The pattern only turns solid where they meet.

- **Drag one sheet across the other.** The page counts how many crossings have the same colour on both threads.
- **Let the threads slip** and watch the edges go feathery.
- **Dye only one sheet** to see why both are needed.
- **Draw your own** pattern, weave it, and share it as a link. The pattern is in the link itself.

## How it works

Every pixel is worked out in a WebGL shader. It finds which upright and which sideways thread it is on, reads the dye at that point along each, and shows the one that passes on top. There are 144 threads each way and no pictures anywhere.

| Check (`npm test`) | Result |
|---|---|
| Sheets lined up, no slip | all 20,736 crossings match, for every pattern |
| One sheet moved by a knot | match falls |
| Moved by a whole repeat | match returns to all of them |
| More slip | less match, every time |
| A drawn pattern sent as a link | comes back the same, and broken links are refused |

## Limits

- The patterns are mine, not copies of traditional ones.
- I skip the tying and dyeing, which is most of the real work.
- A real sari has far more threads than this.
- The match is counted from where the threads sit to the nearest thread. The softness at the edge of each knot is only for the eye and is not counted.
- It needs WebGL 2.

## Run it

```sh
node serve.js     # http://localhost:4180
npm test          # Node 20 or later, no dependencies
```

## Where I read about it

- [Ikat](https://en.wikipedia.org/wiki/Ikat), for double ikat and the blur
- [Patola sari](https://en.wikipedia.org/wiki/Patola_sari), for the elephants and parrots
- [The Better India on the Salvi weavers of Patan](https://www.thebetterindia.com/241046/gujarat-patan-patola-india-traditonal-sari-saree-how-to-buy-cost-make-handmade-history-lakhs-india-gop94/amp/), for the time it takes

Type is Kumar One and Hind Vadodara, under the OFL. Code is MIT. Built with Claude Code.
