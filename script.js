gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".two",
    start: "top 95%",
    end: "70% 60%",
    scrub: true,
  }
});

tl.addLabel("orange")

tl.to("#fanta", {
  top: "110%",
  left: "0%"
}, "orange")

tl.to("#orange-cut", {
  top: "160%",
  left: "10%"
}, "orange")
tl.to("#orange", {
    width:"15%",
  top: "170%",
  right: "10%"
}, "orange")
tl.to("#leaf", {
    width:"15%",
  top: "180%",
  rotate:"200deg",
  left: "70%",
}, "orange")
tl.to("#leaf2", {
    width:"15%",
  top: "160%",
  rotate:"200deg",
  left: "0%",
}, "orange")

const tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".three",
    start: "top 95%",
    end: "70% 60%",
    scrub: true,
    markers: false,
  }
});

tl2.from("#lemon1", {
  rotate: "-90deg",
  left: "-50%",
  top: "110%",
}, 'ca')

tl2.from("#cococola", {
  rotate: "-90deg",
  top: "110%",
}, 'ca')

// Fixed section: Use position parameter "<" to start all at the same time
tl2.from("#cocacola", {
  y: 200,
  rotate: -90,
  opacity: 0
}, "<")
.from("#pepsi", {
  y: 200,
  rotate: -90,
  opacity: 0
}, "<")
.from("#lemon1", {  // Changed .lemon1 to #lemon1 for consistency
  x: -200,
  rotate: -180,
  opacity: 0
}, "<")
.from(".lemon2", {
  x: 200,
  rotate: 180,
  opacity: 0
}, "<")
.to("#cocacola", {
  rotate: 0
}, "<")
.to("#pepsi", {
  rotate: 0
}, "<");
tl2.to("#orange-cut", {
  width: "19%",
  scale: 1,
  left: "41%",
  top: "200%"
}, "ca");

tl2.to("#fanta",{
  width:"35%",
  left:"33%",
  top:"210%"
},'ca')