export type BuildStep = {
  id: string
  index: string
  kicker: string
  title: string
  body: string
  specs: string[]
  from: number
}

export const BUILD_STEPS: BuildStep[] = [
  {
    id: 'blueprint',
    index: '00',
    kicker: 'Exploded view',
    title: 'Every build starts as linework.',
    body: 'Twelve subsystems, zero colour. Keep scrolling and each part of the AGV will travel from this exploded blueprint into place — still wireframe until the last bolt is home.',
    specs: ['4-wheel RC platform', '360° scan', '3 TOPS NPU', 'SAE Level-2'],
    from: 0,
  },
  {
    id: 'chassis',
    index: '01',
    kicker: 'Rolling chassis',
    title: 'Start with the frame.',
    body: 'A 4WD off-road tub chassis takes shape first: suspension arms, gold shocks, knobby tyres and slotted alloy deck plates. This is the mechanical stage every other subsystem bolts onto.',
    specs: ['4WD tub chassis', 'Independent suspension', 'Alloy deck plates'],
    from: 0.05,
  },
  {
    id: 'lidar',
    index: '02',
    kicker: 'Perception',
    title: 'Give it a 360° sense of space.',
    body: 'The RPLIDAR A1 mounts centre-deck. Its rotating turret fires ~8,000 laser samples every second across a 12 m radius, turning polar distances into the point cloud that feeds mapping.',
    specs: ['0.15–12 m range', '5–10 Hz scan', '300 RPM', 'UART · 5 V'],
    from: 0.2,
  },
  {
    id: 'compute',
    index: '03',
    kicker: 'Compute',
    title: 'Mount the brain.',
    body: 'A Radxa Cubie A7A lands beside the scanner. The Allwinner A733 octa-core with 3 TOPS NPU runs Ubuntu 22.04 and ROS 2 Humble — handling mapping, A* planning and the PPO policy.',
    specs: ['Allwinner A733 · 2.0 GHz', 'LPDDR5 · 16 GB', '40-pin GPIO', 'Wi-Fi 6 · BT 5.4'],
    from: 0.34,
  },
  {
    id: 'drive',
    index: '04',
    kicker: 'Drive & steering',
    title: 'Wire the muscles.',
    body: 'A 1300KV brushless motor and 30A bi-directional ESC drive the rear wheels, an MG90S micro servo steers the front axle, and a 2S–4S LiPo pack feeds the whole stack.',
    specs: ['1300KV BLDC · ~275 W', '30A bi-directional ESC', 'MG90S steering servo', '2S–4S LiPo'],
    from: 0.48,
  },
  {
    id: 'assembly',
    index: '05',
    kicker: 'Assembly complete',
    title: 'Everything in its place.',
    body: 'Wings, hub caps, belt drive and power loom lock in. Chassis, perception, compute and drivetrain are now one machine — still monochrome, just structure and clearance.',
    specs: ['Assembly 100%', '0 collisions by design', 'Awaiting power'],
    from: 0.64,
  },
  {
    id: 'power',
    index: '06',
    kicker: 'Power on',
    title: 'System online.',
    body: 'Colour floods in as the stack wakes up: LiDAR spinning at 300 RPM, occupancy grid updating live, A* returning an optimal path in a quarter of a second.',
    specs: ['98% goal success', '0.00 collision rate', '< 0.25 s planning'],
    from: 0.78,
  },
]

export function stepForProgress(progress: number): number {
  let idx = 0
  for (let i = 0; i < BUILD_STEPS.length; i++) {
    if (progress >= BUILD_STEPS[i].from) idx = i
  }
  return idx
}

export const PIPELINE = [
  {
    index: '01',
    tag: 'Perception',
    title: 'Sense the room',
    body: 'RPLIDAR A1 captures a 360° distance ring at up to 8,000 samples per second. Each polar reading is projected into Cartesian space.',
    formula: 'x = r · cos θ   y = r · sin θ',
  },
  {
    index: '02',
    tag: 'Mapping',
    title: 'Build the occupancy grid',
    body: 'Raw points collapse into a binary grid of occupied and free cells. Morphological dilation inflates obstacles into a safety buffer around the AGV footprint.',
    formula: 'G(i, j) ∈ { 0 free, 1 obstacle }',
  },
  {
    index: '03',
    tag: 'Global planning',
    title: 'Search with A*',
    body: 'An 8-connected A* search expands the lowest-cost nodes with unit orthogonal cost and √2 diagonal cost. The Euclidean heuristic is admissible and consistent, so the path stays optimal.',
    formula: 'f(n) = g(n) + h(n)',
  },
  {
    index: '04',
    tag: 'Local policy',
    title: 'Learn with PPO',
    body: 'A PyTorch PPO agent observes the grid and robot pose, trained across 8,000 episodes to pick local actions that avoid collisions and adapt when the layout changes.',
    formula: 'policy π(a | s)  ·  8,000 episodes',
  },
  {
    index: '05',
    tag: 'Control',
    title: 'Turn plans into motion',
    body: 'Velocity commands are smoothed with acceleration and deceleration profiles. As the vehicle closes on an obstacle, the controller steps speed down for every grid cell of proximity.',
    formula: 'v ← v − 5 km/h · per cell',
  },
  {
    index: '06',
    tag: 'Evaluation',
    title: 'Measure what matters',
    body: 'Every run is scored on planning time, path optimality ratio, minimum and average clearance, collision rate and replanning latency in both static and dynamic layouts.',
    formula: 'optimality = planned ÷ shortest',
  },
]

export const METRICS = [
  { value: '98%', label: 'Goal success rate', note: 'Static indoor runs · 95–97% semi-outdoor' },
  { value: '0.00', label: 'Collision rate', note: 'Indoor · 0.00–0.02 semi-outdoor' },
  { value: '< 0.25s', label: 'A* planning time', note: 'Indoor · 0.05–0.45 s semi-outdoor' },
  { value: '1.00–1.05', label: 'Path optimality ratio', note: 'Indoor · 1.00–1.08 semi-outdoor' },
]

export const RESULTS_ROWS = [
  { metric: 'Planning time', indoor: '0.03 – 0.25 s', outdoor: '0.05 – 0.45 s' },
  { metric: 'Path length', indoor: '65.95 – 135.89 units', outdoor: '105.95 – 235.89 units' },
  { metric: 'Minimum clearance', indoor: '≥ 2.00 cells', outdoor: '≥ 3.20 cells' },
  { metric: 'Average clearance', indoor: '12.00 – 18.50 cells', outdoor: '19.50 – 30.00 cells' },
  { metric: 'Collision rate', indoor: '0.00', outdoor: '0.00 – 0.02' },
  { metric: 'Path optimality ratio', indoor: '1.00 – 1.05', outdoor: '1.00 – 1.08' },
  { metric: 'Replanning latency', indoor: '< 0.50 s', outdoor: '< 3.20 s' },
  { metric: 'Success rate', indoor: '98%', outdoor: '95% – 97%' },
]

export const HARDWARE = [
  {
    index: '01',
    name: 'RPLIDAR A1',
    kind: '2D LiDAR · Perception',
    body: 'A 360° laser scanner that measures range by triangulation and streams scans over UART.',
    specs: ['0.15 – 12 m range', '5 – 10 Hz · 8,000 samples/s', '300 RPM · 5 V · ~0.5 W', '1–2.5% distance accuracy'],
  },
  {
    index: '02',
    name: 'Radxa Cubie A7A',
    kind: 'Single-board computer · Compute',
    body: 'The main processing unit running the perception, planning and control stack on Linux.',
    specs: ['Allwinner A733 · 8 cores to 2.0 GHz', 'LPDDR5 up to 16 GB', '3 TOPS NPU · Wi-Fi 6 · BT 5.4', '40-pin GPIO · USB 3.1 · microSD/eMMC'],
  },
  {
    index: '03',
    name: '1300KV BLDC Motor',
    kind: 'Brushless drive · Propulsion',
    body: 'High-efficiency outrunner driving the rear wheels through the ESC.',
    specs: ['~275 W · 80–90% efficiency', '9,620 – 19,240 RPM no-load', '2S–4S LiPo · 28 A max', '1300 KV'],
  },
  {
    index: '04',
    name: '30A Bi-directional ESC',
    kind: 'Motor controller · Drive',
    body: 'Electronic speed controller translating PWM throttle commands into forward and reverse motor drive.',
    specs: ['30 A continuous', '2S – 4S LiPo', 'PWM from Radxa GPIO', 'Forward / reverse'],
  },
  {
    index: '05',
    name: 'MG90S Micro Servo',
    kind: 'Actuator · Steering',
    body: 'PWM-driven steering servo linked to the front axle for precise angular positioning.',
    specs: ['0° – 180° travel', 'PWM control signal', 'Front-axle steering', 'Metal-gear micro servo'],
  },
  {
    index: '06',
    name: '4WD RC Chassis + LiPo',
    kind: 'Platform · Power',
    body: 'Off-road four-wheel chassis with independent suspension, alloy deck plates and a rechargeable LiPo pack.',
    specs: ['4-wheel off-road chassis', 'Knobby tyres · oil shocks', 'Alloy deck plates', '2S–4S rechargeable LiPo'],
  },
]

export type Photo = { src: string; title: string; meta: string; span: 'wide' | 'tall' }

export const PHOTOS: Photo[] = [
  { src: '/photos/side.jpg', title: 'Profile, loaded deck', meta: 'LiDAR centre · red Radxa board · 1300KV motor at rear', span: 'wide' },
  { src: '/photos/top.jpg', title: 'Top-down, chassis only', meta: 'Orange BLDC motor, red Radxa board, RPLIDAR A1', span: 'tall' },
  { src: '/photos/rear-three-quarter.jpg', title: 'Profile, far side', meta: 'Red Radxa board, gold motor, white ESC mount', span: 'wide' },
  { src: '/photos/front-low.jpg', title: 'Front elevation', meta: 'Knobby tyres, suspension arms, bumper bar', span: 'tall' },
  { src: '/photos/front.jpg', title: 'Three-quarter, room test', meta: 'Unpowered prototype on the floor', span: 'tall' },
  { src: '/photos/rear-side.jpg', title: 'High three-quarter', meta: 'Radxa board, red wiring and LiDAR turret', span: 'tall' },
  { src: '/photos/nose.jpg', title: 'Nose-on, raised view', meta: 'Bumper plate, steering knuckles, turret', span: 'tall' },
  { src: '/photos/three-quarter.jpg', title: 'Rear three-quarter', meta: 'Gold motor on its mount, LiDAR, Radxa board', span: 'tall' },
]
