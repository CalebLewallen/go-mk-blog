# Missing Links / Images Follow-up

I replaced all `__GHOST_URL__` references with relative URLs.

## Questions / unresolved items

1. `posts/creating-value-in-cre-technology.md` links to `/content/files/dev/naur1985programming.pdf`.  
   I couldn't find this PDF in the repo, and I couldn't confidently map it to a Medium/caleblewallen.com replacement.

2. `posts/the-value-pyramid-in-cre-tech.md` uses image path `/content/images/2023/06/image.png`.  
   I couldn't find a matching local file in this repo to guarantee this path resolves in this static site build.

3. These image URLs still point to `https://170.187.153.50/...` and appear unresolved (timeouts from this host; corresponding `https://caleblewallen.com/content/...` checks returned 404):
   - `posts/you-will-always-have-more-problems-than-you-can-solve.md` -> `https://170.187.153.50/content/images/max/800/0-_2td8krifmr_688j.png`
   - `posts/infographic-negative-leverage-in-2022.md` -> `https://170.187.153.50/content/images/size/w1000/max/800/0-wdlmp-milttcm0hm.png`
   - `posts/infographic-negative-leverage-in-2022.md` -> `https://170.187.153.50/content/images/size/w1000/max/800/1-m-ubannyzppue7jixk6sla.png`
   - `posts/three-ways-ai-will-make-proptech-and-cre-better-in-2023.md` -> `https://170.187.153.50/content/images/max/800/0-0u_kabl-7tokgqvi.gif`
   - `posts/negative-leverage-and-how-to-manage-it.md` -> `https://170.187.153.50/content/images/size/w1000/max/800/1-dgm6sqofw6-xokgcfy-v0q.png`
   - `posts/negative-leverage-and-how-to-manage-it.md` -> `https://170.187.153.50/content/images/max/800/1-dmmm1wcasshmqwix_psjxg.png`
   - `posts/how-to-plan-for-peak-rates-like-a-debt-management-pro.md` -> `https://170.187.153.50/content/images/size/w1000/max/800/1-ui4mqjdn-q8-0kzixtl6zw.png`
   - `posts/how-to-plan-for-peak-rates-like-a-debt-management-pro.md` -> `https://170.187.153.50/content/images/size/w1000/max/800/1--pjapsjbqjh2xiebtwk9ha.png`
   - `posts/how-to-plan-for-peak-rates-like-a-debt-management-pro.md` -> `https://170.187.153.50/content/images/max/800/1-amqzpwjnjsurhvgyizarga.png`
   - `posts/how-to-plan-for-peak-rates-like-a-debt-management-pro.md` -> `https://170.187.153.50/content/images/size/w1000/max/800/1-fmfnqganibcs3kjhmpwd-w.png`
   - `posts/the-whole-is-something-besides-its-parts.md` -> `https://170.187.153.50/content/images/size/w1000/max/800/0-w62aq4mpcynvch-e.png`
   - `posts/the-whole-is-something-besides-its-parts.md` -> `https://170.187.153.50/content/images/size/w1000/max/800/0-d21qeqgrronrfsx6.png`
   - `posts/ai-is-a-power-tool-not-a-robot.md` -> `https://170.187.153.50/content/images/size/w1000/max/800/0-su-q7mvcm9rxvi9b.jpg`
   - `posts/ai-is-a-power-tool-not-a-robot.md` -> `https://170.187.153.50/content/images/size/w1000/max/800/0-erc5v-y-xottd5gf.jpg`
   - `posts/ai-is-a-power-tool-not-a-robot.md` -> `https://170.187.153.50/content/images/max/800/0-utkzwzvictypvemt.png`
   - `posts/finance-concepts-fixed-rate-prepayments.md` -> `https://170.187.153.50/content/images/max/800/1-iasv7cvodgcma5ndvk9c1g.png`
   - `posts/finance-concepts-fixed-rate-prepayments.md` -> `https://170.187.153.50/content/images/max/800/1-dwdq809nep1ictruxrsgbw.png`
   - `posts/finance-concepts-fixed-rate-prepayments.md` -> `https://170.187.153.50/content/images/max/800/1-kkskhpveisonqvobnblfyg.png`
   - `posts/finance-concepts-fixed-rate-prepayments.md` -> `https://170.187.153.50/content/images/max/800/1-woh_9sqrhy86oyo5g5kqta.png`
   - `posts/finance-concepts-fixed-rate-prepayments.md` -> `https://170.187.153.50/content/images/max/800/1-lruadp_hmfmtld4ioa37xq.png`
   - `posts/finance-concepts-fixed-rate-prepayments.md` -> `https://170.187.153.50/content/images/max/800/1-hqydogotxhcz4r0cw9t-yg.png`
   - `posts/finance-concepts-fixed-rate-prepayments.md` -> `https://170.187.153.50/content/images/max/800/1-myfolkdaxshmcpeftlcvbw.png`
   - `posts/finance-concepts-fixed-rate-prepayments.md` -> `https://170.187.153.50/content/images/max/800/1-wyqilvls5yh3wxuzfdezcw.png`
