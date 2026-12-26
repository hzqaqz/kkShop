<script setup>
/**
 * EN 1822 filter-class ladder for the H13 vs H12 guide.
 *
 * Figures follow EN 1822-1:2019: E10–E12 are EPA classes, H13 and H14 are
 * HEPA, U15–U17 are ULPA. H12 is deliberately not part of the ladder: that
 * 99.5% band is E12 in the current standard, an EPA grade. It survives on
 * some packaging from the earlier EN 1822:1998 designation.
 *
 * Bars show the most particles that can pass at MPPS on a log scale, because
 * a linear efficiency bar would make 99.5% and 99.95% look identical.
 */
const groups = [
  {
    id: 'epa',
    name: 'EPA',
    full: 'Efficient Particulate Air',
    classes: [
      { id: 'E10', capture: '≥ 85%', pass: '≤ 15%', penetration: 15 },
      { id: 'E11', capture: '≥ 95%', pass: '≤ 5%', penetration: 5 },
      {
        id: 'E12',
        capture: '≥ 99.5%',
        pass: '≤ 0.5%',
        penetration: 0.5,
        alias: 'old label: H12',
      },
    ],
  },
  {
    id: 'hepa',
    name: 'HEPA',
    full: 'High Efficiency Particulate Air',
    classes: [
      {
        id: 'H13',
        capture: '≥ 99.95%',
        pass: '≤ 0.05%',
        penetration: 0.05,
        focus: true,
      },
      { id: 'H14', capture: '≥ 99.995%', pass: '≤ 0.005%', penetration: 0.005 },
    ],
  },
  {
    id: 'ulpa',
    name: 'ULPA',
    full: 'Ultra Low Penetration Air',
    classes: [
      { id: 'U15', capture: '≥ 99.9995%', pass: '≤ 0.0005%', penetration: 0.0005 },
      { id: 'U16', capture: '≥ 99.99995%', pass: '≤ 0.00005%', penetration: 0.00005 },
      { id: 'U17', capture: '≥ 99.999995%', pass: '≤ 0.000005%', penetration: 0.000005 },
    ],
  },
];

/** Log scale: 0.000001% (the axis floor) to 20%. */
const LOG_FLOOR = -6;
const LOG_CEILING = Math.log10(20);

function barWidth(penetration) {
  const position = (Math.log10(penetration) - LOG_FLOOR) / (LOG_CEILING - LOG_FLOOR);
  return `${Math.max(3, Math.min(100, position * 100)).toFixed(1)}%`;
}
</script>

<template>
  <figure class="filter-chart" aria-labelledby="filter-chart-title">
    <header class="chart-head">
      <p class="chart-kicker">EN 1822:2019 · filter classes</p>
      <p id="filter-chart-title" class="chart-title">
        Minimum efficiency at the most penetrating particle size
      </p>
      <p class="chart-sub">
        Bars show the most particles that can pass at MPPS, on a log scale. Lower is better.
      </p>
    </header>

    <div class="chart-groups">
      <section
        v-for="group in groups"
        :key="group.id"
        class="chart-group"
        :class="`chart-group--${group.id}`"
        :aria-label="`${group.name} classes`"
      >
        <div class="chart-group-head">
          <span class="chart-group-code">{{ group.name }}</span>
          <span class="chart-group-name">{{ group.full }}</span>
        </div>

        <div
          v-for="item in group.classes"
          :key="item.id"
          class="chart-row"
          :class="{ 'is-focus': item.focus }"
        >
          <div class="chart-row-head">
            <span class="chart-class">{{ item.id }}</span>
            <span class="chart-capture">{{ item.capture }}</span>
            <span v-if="item.alias" class="chart-alias">{{ item.alias }}</span>
            <span v-if="item.focus" class="chart-start">first HEPA class</span>
            <span class="chart-pass">{{ item.pass }} get through</span>
          </div>
          <div class="chart-track" aria-hidden="true">
            <span class="chart-bar" :style="{ width: barWidth(item.penetration) }" />
          </div>
        </div>
      </section>
    </div>

    <div class="chart-mps">
      <span class="chart-mps-tag">MPPS</span>
      <p>
        <strong>Most penetrating particle size.</strong> The particle size a filter captures
        least well. Each class is tested at its own MPPS — for these media, typically somewhere
        around 0.1–0.3 µm — so the figure is the worst-case point, not an average.
      </p>
    </div>

    <p class="chart-legacy">
      <strong>H12 is not in this ladder.</strong> The 99.5% band was called H12 under the earlier
      EN 1822 edition; it is E12, an EPA grade, today. HEPA starts at H13.
    </p>

    <figcaption class="chart-caption">
      Figures are minimum integral efficiencies. H13, H14 and the ULPA classes also require a
      minimum local efficiency; EPA classes do not. Source: EN 1822-1:2019.
    </figcaption>
  </figure>
</template>

<style scoped>
.filter-chart {
  margin: 36px 0;
  padding: clamp(20px, 3vw, 32px);
  border: 1px solid rgba(51, 76, 81, 0.13);
  border-radius: 16px;
  background: #fbf7f0;
  color: #334c51;
}

.chart-head {
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(51, 76, 81, 0.12);
}

.chart-kicker {
  margin: 0;
  color: #75949a;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.chart-title {
  margin: 7px 0 0;
  color: #334c51;
  font-size: clamp(19px, 2.1vw, 25px);
  font-weight: 600;
  line-height: 1.18;
}

.chart-sub {
  margin: 8px 0 0;
  color: #5f7a80;
  font-size: 13.5px;
  line-height: 1.5;
}

.chart-groups {
  display: grid;
  gap: 18px;
  margin-top: 20px;
}

.chart-group {
  --group-color: #7f9f9b;
}

.chart-group--epa {
  --group-color: #7f9f9b;
}

.chart-group--hepa {
  --group-color: #334c51;
}

.chart-group--ulpa {
  --group-color: #8a6a4a;
}

.chart-group-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid color-mix(in srgb, var(--group-color) 32%, transparent);
}

.chart-group-code {
  color: var(--group-color);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.chart-group-name {
  color: #6c8a90;
  font-size: 11.5px;
  letter-spacing: 0.02em;
}

.chart-row {
  margin-top: 4px;
  padding: 7px 9px 8px;
  border: 1px solid transparent;
  border-radius: 9px;
}

.chart-row.is-focus {
  margin-top: 8px;
  border-color: rgba(51, 76, 81, 0.16);
  background: #fff;
}

.chart-row-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 10px;
}

.chart-class {
  flex: 0 0 36px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.chart-capture {
  color: #334c51;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.chart-alias,
.chart-start {
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.chart-alias {
  background: rgba(51, 76, 81, 0.09);
  color: #5a7c85;
}

.chart-start {
  background: #334c51;
  color: #fef5ed;
}

.chart-pass {
  margin-left: auto;
  color: #6c8a90;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.chart-track {
  height: 8px;
  margin-top: 8px;
  border-radius: 999px;
  background: rgba(51, 76, 81, 0.08);
  overflow: hidden;
}

.chart-row.is-focus .chart-track {
  background: rgba(51, 76, 81, 0.07);
}

.chart-bar {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--group-color);
}

.chart-mps {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-top: 22px;
  padding: 14px 15px;
  border-radius: 10px;
  background: rgba(212, 235, 229, 0.44);
}

.chart-mps-tag {
  flex: 0 0 auto;
  padding: 2px 7px;
  border-radius: 999px;
  background: #334c51;
  color: #fef5ed;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.chart-mps p {
  margin: 0 !important;
  color: #40595e !important;
  font-size: 13px !important;
  line-height: 1.5 !important;
}

.chart-mps strong {
  color: #334c51;
  font-weight: 600;
}

.chart-legacy {
  margin: 12px 0 0 !important;
  color: #5f7a80 !important;
  font-size: 13px !important;
  line-height: 1.5 !important;
}

.chart-legacy strong {
  color: #334c51;
  font-weight: 600;
}

.chart-caption {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid rgba(51, 76, 81, 0.1);
  color: #75949a;
  font-size: 11.5px;
  line-height: 1.5;
}

@media (max-width: 560px) {
  .filter-chart {
    padding: 20px 16px;
  }

  .chart-row {
    padding-left: 7px;
    padding-right: 7px;
  }

  .chart-pass {
    flex-basis: 100%;
    margin-left: 46px;
    text-align: left;
  }

  .chart-row-head {
    row-gap: 5px;
  }

  .chart-mps {
    flex-direction: column;
    gap: 8px;
  }
}
</style>
