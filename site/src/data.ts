import { asset } from './asset'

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
    body: 'Printed chassis layers, wheels, the RPLIDAR, the compute board and the drivetrain all begin separated in an exploded stack. Keep scrolling and each assembly layer travels into place — still monochrome until the last part lands.',
    specs: ['1:10 belted AWD', '360° scan', '3 TOPS NPU', 'SAE Level-2'],
    from: 0,
  },
  {
    id: 'chassis',
    index: '01',
    kicker: 'Rolling chassis',
    title: 'Start with the frame.',
    body: 'The 1:10 belted-rally chassis comes together first: printed tub and side rails, double-wishbone suspension arms, steering rack and bumper beams, then four knobby tyres on a 259 mm wheelbase.',
    specs: ['Belted AWD · 1:10', 'Double-wishbone suspension', '259 mm wheelbase', '4 × Ø101.9 mm tyres'],
    from: 0.05,
  },
  {
    id: 'lidar',
    index: '02',
    kicker: 'Perception',
    title: 'Give it a 360° sense of space.',
    body: 'The RPLIDAR A1 mounts centre-deck on its fixed base. Only the upper turret rotates, firing ~8,000 laser samples every second across a 12 m radius and turning polar distances into the point cloud that feeds mapping.',
    specs: ['0.15–12 m range', '5–10 Hz scan', '300 RPM', 'UART · 5 V'],
    from: 0.2,
  },
  {
    id: 'compute',
    index: '03',
    kicker: 'Compute',
    title: 'Mount the brain.',
    body: 'A Radxa Cubie A7A lies flat inside the right-front tub bay beside the scanner. The Allwinner A733 octa-core with 3 TOPS NPU runs Ubuntu 22.04 and ROS 2 Humble — handling mapping, A* planning and the PPO policy.',
    specs: ['Allwinner A733 · 2.0 GHz', 'LPDDR5 · 16 GB', '40-pin GPIO', 'Wi-Fi 6 · BT 5.4'],
    from: 0.34,
  },
  {
    id: 'drive',
    index: '04',
    kicker: 'Drive & steering',
    title: 'Wire the muscles.',
    body: 'A transverse 1300KV brushless motor and 30A bi-directional ESC drive the belt system, an MG90S micro servo steers the front rack, and a 3S LiPo pack sits low in the left side of the tub opposite the Radxa to feed the whole stack.',
    specs: ['1300KV BLDC · ~275 W', '30A bi-directional ESC', 'MG90S steering servo', '2S–4S LiPo'],
    from: 0.48,
  },
  {
    id: 'assembly',
    index: '05',
    kicker: 'Assembly complete',
    title: 'Everything in its place.',
    body: 'Body posts, lock clips and four hub caps lock in. Chassis, perception, compute and drivetrain are now one machine — still monochrome, just structure and clearance.',
    specs: ['Assembly 100%', '4 × hub caps fitted', 'Awaiting power'],
    from: 0.64,
  },
  {
    id: 'power',
    index: '06',
    kicker: 'Power on',
    title: 'System online.',
    body: 'Colour floods in as the stack wakes up: the LiDAR head spins up to 300 RPM, the occupancy grid updates live, and A* returns an optimal path in a quarter of a second.',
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
    id: 'lidar',
    name: 'RPLIDAR A1',
    tag: '2D LiDAR · 360° · UART · 0.15–12 m',
    img: asset('/parts/lidar.png'),
    alt: 'SLAMTEC RPLIDAR A1 360-degree LiDAR scanner',
  },
  {
    index: '02',
    id: 'radxa',
    name: 'Radxa Cubie A7A',
    tag: 'SBC · A733 · 3 TOPS NPU · ROS 2',
    img: asset('/parts/radxa.png'),
    alt: 'Radxa Cubie A7A single-board computer',
  },
  {
    index: '03',
    id: 'motor',
    name: '1300KV BLDC Motor',
    tag: 'A2212 outrunner · 2S–4S · 28 A max',
    img: asset('/parts/motor.png'),
    alt: 'Gold A2212 brushless outrunner motor',
  },
  {
    index: '04',
    id: 'esc',
    name: '30A Bi-directional ESC',
    tag: '5 V / 2 A BEC · PWM throttle input',
    img: asset('/parts/esc.png'),
    alt: 'Yellow 30A brushless electronic speed controller with leads',
  },
  {
    index: '05',
    id: 'servo',
    name: 'MG90S Micro Servo',
    tag: 'Steering · 0–180° · metal gear · PWM',
    img: asset('/parts/servo.png'),
    alt: 'MG90S metal-gear micro servo with leads',
  },
  {
    index: '06',
    id: 'lipo',
    name: 'LiPo Battery Pack',
    tag: '2S–4S · 11.1 V 3S · XT60 · 4WD chassis',
    img: asset('/parts/lipo.png'),
    alt: 'Tattu 3S 11.1 V lithium polymer battery pack',
  },
]

export type Photo = { src: string; title: string; meta: string; span: 'wide' | 'tall' }

export const PHOTOS: Photo[] = [
  { src: asset('/photos/side.jpg'), title: 'Profile, loaded deck', meta: 'LiDAR centre · red Radxa board · 1300KV motor at rear', span: 'wide' },
  { src: asset('/photos/top.jpg'), title: 'Top-down, chassis only', meta: 'Orange BLDC motor, red Radxa board, RPLIDAR A1', span: 'tall' },
  { src: asset('/photos/rear-three-quarter.jpg'), title: 'Profile, far side', meta: 'Red Radxa board, gold motor, white ESC mount', span: 'wide' },
  { src: asset('/photos/front-low.jpg'), title: 'Front elevation', meta: 'Knobby tyres, suspension arms, bumper bar', span: 'tall' },
  { src: asset('/photos/front.jpg'), title: 'Three-quarter, room test', meta: 'Unpowered prototype on the floor', span: 'tall' },
  { src: asset('/photos/rear-side.jpg'), title: 'High three-quarter', meta: 'Radxa board, red wiring and LiDAR turret', span: 'tall' },
  { src: asset('/photos/nose.jpg'), title: 'Nose-on, raised view', meta: 'Bumper plate, steering knuckles, turret', span: 'tall' },
  { src: asset('/photos/three-quarter.jpg'), title: 'Rear three-quarter', meta: 'Gold motor on its mount, LiDAR, Radxa board', span: 'tall' },
]
