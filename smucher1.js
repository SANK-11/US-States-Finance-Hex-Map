async function initializeVisualization() {
    try {
      const re = await fetch('data/finance.csv');
      const cs = await re.text();
      const rd = d3.csvParse(cs);
      
      // Procds Data
      const pd = rd.map(it => ({
        state: it.State,
        year: parseInt(it.Year),
        mtr: {
          Total: parseFloat(it["Totals.Tax"]),
          Inter: parseFloat(it["Details.Intergovernmental.Intergovernmental Expenditure"]),
          debt: parseFloat(it["Totals. Debt at end of fiscal year"]),
          Misc: parseFloat(it["Details.Miscellaneous general revenue"]),
          LTax: parseFloat(it["Totals.License tax"])
        }
      }));
      
      // Contain Sizeee
      const hm = document.getElementById('hex-map');
      const lc = document.getElementById('line-chart');
      
      const hw = hm.clientWidth - 20; 

      const hh = hm.clientHeight - 30; 
      
      const lw = lc.clientWidth - 20;


      const lh = lc.clientHeight - 30;
      
      // Set the mapss
      const cf = {
        dimi: { 
          hmp: { width: hw, height: hh },
          lmp: { width: lw, height: lh }
        },
        hexaa: { radius: 20 },
        csta: {
          sellMet: "Total",
          selyer: 1992,
          uglb: false,
          selstate: []
        },
        transs: 500
      };
      
      // Viewing
      const vz = new Viewerr(pd, cf);
      vz.init();
      vz.eventliss();
      
      
      window.addEventListener('resize', () => {
       
        const hw = hm.clientWidth - 20;
        const hh = hm.clientHeight - 30;
        const lw = lc.clientWidth - 20;
        const lh = lc.clientHeight - 30;
        
       


        cf.dimi.hmp = { width: hw, height: hh };
        cf.dimi.lmp = { width: lw, height: lh };
        
        vz.resize();
      });
      
    } catch (er) {
      console.error("Failed to load or process data:", er);
    }
  }
  
  class Viewerr {
    constructor(dt, cf) {
      this.dt = dt;
      this.cf = cf;
      this.an = {
        isPlaying: false,
        interval: null
      };
      
      // Chekerr
      const { radius } = this.cf.hexaa;
      this.hw = Math.sqrt(3) * radius;
      this.hh = 2 * radius;
    }
    
    init() {
      this.hexxmapps();
      this.loinemapping();
      this.fullcheck();
    }
    
    resize() {
      
      d3.select("#hex-map svg").remove();
      d3.select("#line-chart svg").remove();
      this.hexxmapps();
      this.loinemapping();
      this.fullcheck();
    }
    
    hexxmapps() {
      const { width, height } = this.cf.dimi.hmp;
      this.hs = d3.select("#hex-map")
        .append("svg").attr("width", width).attr("height", height);
    }
    
    loinemapping() {
      const { width, height } = this.cf.dimi.lmp;
      this.ls = d3.select("#line-chart")
        .append("svg")  .attr("width", width + 50) .attr("height", height + 30 );
        
      
      this.xs = d3.scaleLinear() .domain([1992, 2019]) .range([60, width - 40]);
        
      this.ys = d3.scaleLinear() .range([height - 40, 20]);
    }
    
    fullcheck() {
      this.fullhexx();
      this.fullline();
    }
    
    fullhexx() {
      const { sellMet, selyer, uglb } = this.cf.csta;
      const { radius } = this.cf.hexaa;
      const { width, height } = this.cf.dimi.hmp;
      
      
      const yd = this.dt.filter(d => d.year === selyer);
      
      
      const dv = uglb 
        ? this.dt.map(d => d.mtr[sellMet])
        : yd.map(d => d.mtr[sellMet]);
        
     
      const cs = d3.scaleSequential(d3.interpolateYlOrRd) .domain([d3.min(dv), d3.max(dv)]);
      const ns = yd.length;
      const cl = Math.min(10, Math.floor(width / (this.hw * 1.5)));
      const rw = Math.ceil(ns / cl);
      
      
      const ar = Math.min(
        radius,
        (width / cl) / 2,
        (height / rw) / 2
      );
      
      
      const hw = Math.sqrt(3) * ar;
      const hh = 2 * ar;
      
      
      const gh = (cx, cy) => {
        return Array.from({ length: 6 }, (_, i) => {
          const ag = (i * Math.PI / 3);
          return [
            cx + ar * Math.cos(ag),
            cy + ar * Math.sin(ag)
          ].join(",");
        }).join(" ");
      };
      
      this.hs.selectAll(".state-tooltip").remove();
      const hx = this.hs.selectAll("polygon")
        .data(yd, d => d.state);
      
      // seletc the hexx
      hx.enter()
        .append("polygon") .attr("points", (d, i) => {
          const co = i % cl;
          const ro = Math.floor(i / cl);
          const cx = co * hw * 1.5 + hw;
          const cy = ro * hh * 0.85 + hh;
          return gh(cx, cy);
        })
        .attr("stroke", "#000") .attr("fill", d => cs(d.mtr[sellMet])) .attr("data-state", d => d.state)
        .on("click", (ev, d) => {
          this.cf.csta.selstate = [d.state];
          this.fullline();
        })
        .on("mouseover", (ev, d) => {
          const el = ev.target;
          const bb = el.getBBox();
          
          this.hs.append("text")
            .attr("class", "state-tooltip") .attr("x", bb.x + bb.width/2) .attr("y", bb.y + bb.height/2) .attr("text-anchor", "middle")
            .attr("dy", "0.3em")  .attr("font-size", "10px") .text(d.state);
        })
        .on("mouseout", () => {
          this.hs.selectAll(".state-tooltip").remove();
        })
        .merge(hx) .transition() .duration(this.cf.transs) .attr("fill", d => cs(d.mtr[sellMet]));
      
      
      hx.exit() .transition() .duration(this.cf.transs) .remove();
      this.hs.selectAll(".legend").remove();
      
      const lg = this.hs.append("g")
        .attr("class", "legend") .attr("transform", `translate(${width - 100}, 20)`);
      
      const lv = [
        d3.min(dv),
        d3.median(dv),
        d3.max(dv)
      ];
      
      lg.append("text")
        .attr("x", 0) .attr("y", -5) .attr("font-size", "10px") .text("Legend");
      
      lv.forEach((vl, i) => {
        lg.append("rect")
          .attr("x", 0) .attr("y", i * 15) .attr("width", 10) .attr("height", 10) .attr("fill", cs(vl));
          
        lg.append("text")
          .attr("x", 15) .attr("y", i * 15 + 9) .attr("font-size", "9px") .text(Math.round(vl).toLocaleString());
      });
    }
    
    fullline() {
      const { sellMet, selstate } = this.cf.csta;
      const { width, height } = this.cf.dimi.lmp;
      
      this.ls.selectAll(".axis").remove();
      this.ls.selectAll(".state-label").remove();
      this.ls.selectAll(".no-state-message").remove();
      
      if (!selstate.length) {
       this.ls.append("text")
          .attr("class", "no-state-message") .attr("x", width / 2) .attr("y", height / 2) .attr("text-anchor", "middle")
          .text("Click on a state in the map above to view its trend");
        return;
      }
      
      const sd = this.dt.filter(d => selstate.includes(d.state));
      const sg = d3.group(sd, d => d.state);
      const av = sd.map(d => d.mtr[sellMet]);
      this.ys.domain([0, d3.max(av) * 1.1]);
      
      // line maker
      const lg = d3.line()
        .x(d => this.xs(d.year)) .y(d => this.ys(d.mtr[sellMet]));
      
      // draw line
      const ln = this.ls.selectAll(".line")
        .data(Array.from(sg.entries()), d => d[0]);
      
      ln.enter()
        .append("path") .attr("class", "line") .attr("fill", "none") .attr("stroke", "steelblue") .attr("stroke-width", 2)
        .attr("d", d => lg(d[1])) .merge(ln) .transition() .duration(this.cf.transs) .attr("d", d => lg(d[1]));
      
      ln.exit()
        .transition() .duration(this.cf.transs) .remove();
      
      Array.from(sg.entries()).forEach(([st, dt]) => {
        const sd = [...dt].sort((a, b) => b.year - a.year);
        const lp = sd[0];
        
        if (lp) {
          this.ls.append("text")
            .attr("class", "state-label") .attr("x", this.xs(lp.year) + 5) .attr("y", this.ys(lp.mtr[sellMet])) .attr("dy", "0.35em")
            .text(st);
        }
      });
      
      // tite
      this.ls.append("text")
        .attr("class", "axis-title") .attr("x", width / 2) .attr("y", 10) .attr("text-anchor", "middle") .text(`${sellMet.charAt(0).toUpperCase() + sellMet.slice(1)} Over Time`);
      
        const xa = d3.axisBottom(this.xs)
        .tickFormat(d3.format("d")) .ticks(8);
      
      const ya = d3.axisLeft(this.ys)
        .ticks(5) .tickFormat(d => {
          if (d >= 1000000) return (d / 1000000).toFixed(1) + "M";
          if (d >= 1000) return (d / 1000).toFixed(1) + "K";
          return d;
        });
      
      this.ls.append("g")
        .attr("class", "axis x-axis") .attr("transform", `translate(0, ${height - 30})`) .call(xa);
        
      this.ls.append("g")
        .attr("class", "axis y-axis") .attr("transform", "translate(60, 0)") .call(ya);
        
      this.ls.append("text")
        .attr("class", "axis-label") .attr("x", width / 2) .attr("y", height - 5) .attr("text-anchor", "middle")
        .attr("font-size", "10px") .text("Year");
        
      this.ls.append("text")
        .attr("class", "axis-label") .attr("transform", "rotate(-90)") .attr("x", -height / 2) .attr("y", 15) .attr("text-anchor", "middle")
        .attr("font-size", "10px") .text(sellMet);
    }
    
    eventliss() {
      d3.select("#attribute").on("change", ev => {
        this.cf.csta.sellMet = ev.target.value;
        this.fullcheck();
      });
      
      // scale
      d3.select("#scale-toggle").on("change", ev => {
        this.cf.csta.uglb = ev.target.checked;
        this.fullhexx();
      });
      
      // yyear slider
      d3.select("#year").on("input", ev => {
        this.cf.csta.selyer = parseInt(ev.target.value);
        d3.select("#year-display").text(this.cf.csta.selyer);
        this.fullhexx();
      });
      
      // play
      d3.select("#play-button").on("click", ev => {
        if (this.an.isPlaying) {
          clearInterval(this.an.interval);
          ev.target.textContent = "Play";
        } else {
          this.an.interval = setInterval(() => {
            const { selyer } = this.cf.csta;
            if (selyer >= 2019) {
              clearInterval(this.an.interval);

              this.an.isPlaying = false;

              ev.target.textContent = "Play";
              return;
            }
            
            const ny = Math.min(2019, selyer + 1);

            this.cf.csta.selyer = ny;
            
            d3.select("#year").property("value", ny);
            
            d3.select("#year-display").text(ny);

            this.fullhexx();
          }, 500);
          
          ev.target.textContent = "Pause";
        }
        
        this.an.isPlaying = !this.an.isPlaying;
      });
    }
  }
  
  
  document.addEventListener('DOMContentLoaded', initializeVisualization);