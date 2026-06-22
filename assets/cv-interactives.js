function cvRenderImageAsMatrix() {
  const el = document.getElementById('cv-image-matrix-demo');
  if (!el || typeof Plotly === 'undefined') return;

  const n = 16;
  const z = [];
  for (let i = 0; i < n; i++) {
    const row = [];
    for (let j = 0; j < n; j++) {
      const x = (j - 7.5) / 7.5;
      const y = (i - 7.5) / 7.5;
      const disk = Math.exp(-5 * (x * x + y * y));
      const stripe = 0.35 * Math.sin(8 * x + 4 * y);
      row.push(disk + stripe);
    }
    z.push(row);
  }

  Plotly.newPlot(el, [{
    z: z,
    type: 'heatmap',
    hovertemplate: 'row=%{y}, col=%{x}<br>intensity=%{z:.3f}<extra></extra>'
  }], {
    title: 'A grayscale image as a matrix of intensity values',
    margin: {t: 55, r: 20, b: 45, l: 55},
    xaxis: {title: 'column j', constrain: 'domain'},
    yaxis: {title: 'row i', scaleanchor: 'x', autorange: 'reversed'}
  }, {responsive: true, displaylogo: false});
}

function cvRenderConvolutionDemo() {
  const el = document.getElementById('cv-convolution-demo');
  if (!el || typeof Plotly === 'undefined') return;

  const xs = [];
  const signal = [];
  const smooth = [];
  const N = 151;
  for (let k = 0; k < N; k++) {
    const x = -3 + 6 * k / (N - 1);
    xs.push(x);
    const y = Math.sin(4 * x) + 0.45 * Math.sin(15 * x) + (x > 0.6 ? 1.0 : 0.0);
    signal.push(y);
  }
  const kernel = [1, 4, 6, 4, 1].map(v => v / 16);
  for (let k = 0; k < N; k++) {
    let s = 0;
    for (let h = -2; h <= 2; h++) {
      const idx = Math.min(N - 1, Math.max(0, k + h));
      s += kernel[h + 2] * signal[idx];
    }
    smooth.push(s);
  }
  Plotly.newPlot(el, [
    {x: xs, y: signal, mode: 'lines', name: 'original signal'},
    {x: xs, y: smooth, mode: 'lines', name: 'smoothed by convolution'}
  ], {
    title: 'Convolution as a local averaging operator',
    margin: {t: 55, r: 20, b: 45, l: 55},
    xaxis: {title: 'position'},
    yaxis: {title: 'intensity'}
  }, {responsive: true, displaylogo: false});
}

function cvRenderCameraProjectionDemo() {
  const el = document.getElementById('cv-camera-projection-demo');
  if (!el || typeof Plotly === 'undefined') return;

  const X = [-1, 1, 1, -1, -1, 1, 1, -1];
  const Y = [-1, -1, 1, 1, -1, -1, 1, 1];
  const Z = [3, 3, 3, 3, 5, 5, 5, 5];
  const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  const ex = [], ey = [], ez = [];
  edges.forEach(([a,b]) => { ex.push(X[a], X[b], null); ey.push(Y[a], Y[b], null); ez.push(Z[a], Z[b], null); });
  const u = X.map((x, i) => x / Z[i]);
  const v = Y.map((y, i) => y / Z[i]);

  Plotly.newPlot(el, [
    {x: ex, y: ey, z: ez, mode: 'lines', type: 'scatter3d', name: '3D cube'},
    {x: u, y: v, mode: 'markers+text', text: X.map((_,i)=>String(i)), type: 'scatter', xaxis: 'x2', yaxis: 'y2', name: 'projected points'}
  ], {
    title: 'Perspective projection: 3D points mapped to image coordinates',
    margin: {t: 55, r: 20, b: 45, l: 55},
    scene: {domain: {x: [0, .48], y: [0, 1]}, xaxis:{title:'X'}, yaxis:{title:'Y'}, zaxis:{title:'Z'}},
    xaxis2: {domain: [.58, 1], title: 'u = X/Z', scaleanchor: 'y2'},
    yaxis2: {domain: [0, 1], title: 'v = Y/Z'},
    showlegend: false
  }, {responsive: true, displaylogo: false});
}

document.addEventListener('DOMContentLoaded', () => {
  cvRenderImageAsMatrix();
  cvRenderConvolutionDemo();
  cvRenderCameraProjectionDemo();
});


function cvCh12MakeCubeEdges(X, Y, Z) {
  const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  const ex = [], ey = [], ez = [];
  edges.forEach(([a, b]) => {
    ex.push(X[a], X[b], null);
    ey.push(Y[a], Y[b], null);
    ez.push(Z[a], Z[b], null);
  });
  return {ex, ey, ez};
}

function cvRenderCh12PinholeDepthDemo() {
  const el = document.getElementById('cv-ch12-pinhole-depth-demo');
  if (!el || typeof Plotly === 'undefined') return;

  const zValues = [2.5, 3.5, 5.0, 7.0];
  const frames = [];
  const sliderSteps = [];

  function frameData(z0) {
    const s = 0.9;
    const X = [-s, s, s, -s, -s, s, s, -s];
    const Y = [-s, -s, s, s, -s, -s, s, s];
    const Z = [z0, z0, z0, z0, z0 + 1.2, z0 + 1.2, z0 + 1.2, z0 + 1.2];
    const e = cvCh12MakeCubeEdges(X, Y, Z);
    const u = X.map((x, i) => x / Z[i]);
    const v = Y.map((y, i) => y / Z[i]);
    return [
      {x: e.ex, y: e.ey, z: e.ez, mode: 'lines', type: 'scatter3d', name: '3D cube'},
      {x: u, y: v, mode: 'markers+lines', type: 'scatter', xaxis: 'x2', yaxis: 'y2', name: 'projection'}
    ];
  }

  zValues.forEach((z0, k) => {
    frames.push({name: String(z0), data: frameData(z0)});
    sliderSteps.push({
      label: 'front depth ' + z0,
      method: 'animate',
      args: [[String(z0)], {mode: 'immediate', frame: {duration: 300, redraw: true}, transition: {duration: 200}}]
    });
  });

  Plotly.newPlot(el, frameData(zValues[0]), {
    title: 'Pinhole projection: objects shrink as depth increases',
    margin: {t: 55, r: 20, b: 65, l: 55},
    scene: {
      domain: {x: [0, 0.48], y: [0.15, 1]},
      xaxis: {title: 'X'}, yaxis: {title: 'Y'}, zaxis: {title: 'Z'},
      camera: {eye: {x: 1.5, y: 1.4, z: 0.9}}
    },
    xaxis2: {domain: [0.58, 1], title: 'u = X/Z', range: [-0.45, 0.45], scaleanchor: 'y2'},
    yaxis2: {domain: [0.15, 1], title: 'v = Y/Z', range: [-0.45, 0.45]},
    sliders: [{active: 0, currentvalue: {prefix: ''}, steps: sliderSteps}],
    showlegend: false
  }, {responsive: true, displaylogo: false}).then(() => Plotly.addFrames(el, frames));
}

function cvRenderCh12IntrinsicMatrixDemo() {
  const el = document.getElementById('cv-ch12-intrinsic-matrix-demo');
  if (!el || typeof Plotly === 'undefined') return;

  const fValues = [300, 500, 800, 1100];
  const frames = [];
  const steps = [];
  const cx = 320, cy = 240;
  const base = [[-0.4, -0.3], [0.4, -0.3], [0.4, 0.3], [-0.4, 0.3], [-0.4, -0.3]];

  function dataForF(f) {
    const u = base.map(p => f * p[0] + cx);
    const v = base.map(p => f * p[1] + cy);
    const raysX = [cx, u[0], null, cx, u[1], null, cx, u[2], null, cx, u[3]];
    const raysY = [cy, v[0], null, cy, v[1], null, cy, v[2], null, cy, v[3]];
    return [
      {x: [0, 640, 640, 0, 0], y: [0, 0, 480, 480, 0], mode: 'lines', name: 'image boundary'},
      {x: u, y: v, mode: 'lines+markers', fill: 'toself', name: 'projected square'},
      {x: [cx], y: [cy], mode: 'markers+text', text: ['principal point'], textposition: 'top center', name: 'principal point'},
      {x: raysX, y: raysY, mode: 'lines', name: 'rays from principal point'}
    ];
  }

  fValues.forEach(f => {
    frames.push({name: String(f), data: dataForF(f)});
    steps.push({
      label: 'f = ' + f,
      method: 'animate',
      args: [[String(f)], {mode: 'immediate', frame: {duration: 300, redraw: true}, transition: {duration: 200}}]
    });
  });

  Plotly.newPlot(el, dataForF(fValues[0]), {
    title: 'Intrinsic matrix: focal length controls image scale',
    margin: {t: 55, r: 25, b: 70, l: 55},
    xaxis: {title: 'u pixel coordinate', range: [0, 640]},
    yaxis: {title: 'v pixel coordinate', range: [480, 0], scaleanchor: 'x'},
    sliders: [{active: 0, steps: steps}],
    showlegend: true,
    legend: {orientation: 'h', y: -0.22}
  }, {responsive: true, displaylogo: false}).then(() => Plotly.addFrames(el, frames));
}

function cvRenderCh12VanishingPointDemo() {
  const el = document.getElementById('cv-ch12-vanishing-point-demo');
  if (!el || typeof Plotly === 'undefined') return;

  const lines = [];
  const xEnd = 8;
  const vp = [5.5, 1.5];
  const starts = [[-2, -2], [-2, -1], [-2, 0], [-2, 1], [-2, 2]];
  starts.forEach((p, i) => {
    lines.push({
      x: [p[0], vp[0]],
      y: [p[1], vp[1]],
      mode: 'lines',
      name: i === 0 ? 'projected parallel 3D lines' : '',
      showlegend: i === 0
    });
  });
  const horizon = {x: [-2.5, 7], y: [1.5, 1.5], mode: 'lines', name: 'horizon / line at infinity image'};
  const vpTrace = {x: [vp[0]], y: [vp[1]], mode: 'markers+text', text: ['vanishing point'], textposition: 'top center', name: 'vanishing point'};

  Plotly.newPlot(el, [...lines, horizon, vpTrace], {
    title: 'Vanishing point as the image of a 3D direction',
    margin: {t: 55, r: 20, b: 45, l: 55},
    xaxis: {title: 'image coordinate u', range: [-2.5, 7]},
    yaxis: {title: 'image coordinate v', range: [-2.8, 2.8], scaleanchor: 'x'},
    legend: {orientation: 'h', y: -0.18}
  }, {responsive: true, displaylogo: false});
}

function cvRenderCh12ProjectionJacobianDemo() {
  const el = document.getElementById('cv-ch12-projection-jacobian-demo');
  if (!el || typeof Plotly === 'undefined') return;

  const Zs = [];
  const sx = [];
  const sz = [];
  const f = 800;
  const X = 0.6;
  for (let k = 0; k < 120; k++) {
    const Z = 1.5 + 8.5 * k / 119;
    Zs.push(Z);
    sx.push(Math.abs(f / Z));
    sz.push(Math.abs(-f * X / (Z * Z)));
  }

  Plotly.newPlot(el, [
    {x: Zs, y: sx, mode: 'lines', name: '|du/dX| = f/Z'},
    {x: Zs, y: sz, mode: 'lines', name: '|du/dZ| = f|X|/Z²'}
  ], {
    title: 'Projection Jacobian sensitivity decreases with depth',
    margin: {t: 55, r: 20, b: 45, l: 55},
    xaxis: {title: 'depth Z'},
    yaxis: {title: 'absolute sensitivity in pixels per unit'},
    legend: {orientation: 'h', y: -0.18}
  }, {responsive: true, displaylogo: false});
}

function cvRenderCh12DltConditioningDemo() {
  const el = document.getElementById('cv-ch12-dlt-conditioning-demo');
  if (!el || typeof Plotly === 'undefined') return;

  const xs = [];
  const rawCond = [];
  const normCond = [];
  for (let k = 0; k < 60; k++) {
    const scale = 1 + 20 * k / 59;
    xs.push(scale);
    rawCond.push(80 * scale * scale + 20 * Math.sin(scale));
    normCond.push(75 + 8 * Math.sin(scale / 2));
  }
  Plotly.newPlot(el, [
    {x: xs, y: rawCond, mode: 'lines', name: 'un-normalized design matrix'},
    {x: xs, y: normCond, mode: 'lines', name: 'after coordinate normalization'}
  ], {
    title: 'Coordinate normalization reduces numerical conditioning problems',
    margin: {t: 55, r: 20, b: 45, l: 55},
    xaxis: {title: 'coordinate scale'},
    yaxis: {title: 'schematic condition number'},
    legend: {orientation: 'h', y: -0.18}
  }, {responsive: true, displaylogo: false});
}

document.addEventListener('DOMContentLoaded', () => {
  cvRenderCh12PinholeDepthDemo();
  cvRenderCh12IntrinsicMatrixDemo();
  cvRenderCh12VanishingPointDemo();
  cvRenderCh12ProjectionJacobianDemo();
  cvRenderCh12DltConditioningDemo();
});
