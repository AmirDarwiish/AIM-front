import type { CSSProperties } from 'react';

type BlockProps = { x: number; y: number; z: number; w: number; d: number; h: number; material?: string };
function Block({ x, y, z, w, d, h, material = 'stone' }: BlockProps) {
  const style = { '--x': `${x}px`, '--y': `${y}px`, '--z': `${z}px`, '--w': `${w}px`, '--d': `${d}px`, '--h': `${h}px` } as CSSProperties;
  return <div className={`la-maquette-block la-maquette-${material}`} style={style}><i className="la-maquette-top" /><i className="la-maquette-front" /><i className="la-maquette-side" /></div>;
}

/** A lightweight CSS 3D study, separate from photographs of delivered work. */
export default function ArchitecturalModel({ en }: { en: boolean }) {
  return <div className="la-maquette-stage" role="img" aria-label={en ? 'Conceptual three-dimensional architectural model of a contemporary villa' : 'مجسّم معماري تصوّري ثلاثي الأبعاد لفيلا معاصرة'}>
    <div className="la-maquette-halo" aria-hidden="true" />
    <div className="la-maquette-camera" aria-hidden="true"><div className="la-maquette-world">
      <div className="la-maquette-shadow" />
      <Block x={0} y={0} z={0} w={300} d={240} h={13} material="base" />
      <Block x={12} y={12} z={13} w={276} d={216} h={3} material="land" />
      <Block x={32} y={27} z={16} w={222} d={151} h={8} />
      <Block x={52} y={40} z={24} w={180} d={116} h={62} material="glass" />
      <Block x={52} y={40} z={24} w={48} d={116} h={62} />
      <Block x={32} y={27} z={86} w={222} d={151} h={8} />
      <Block x={67} y={40} z={94} w={165} d={106} h={58} material="glass" />
      <Block x={67} y={40} z={94} w={48} d={106} h={58} />
      <Block x={54} y={27} z={152} w={200} d={136} h={9} />
      <Block x={73} y={40} z={161} w={164} d={102} h={3} material="roof" />
      {[38, 102, 176, 242].map(x => <Block key={x} x={x} y={165} z={24} w={5} d={5} h={62} material="column" />)}
      {[75, 156, 242].map(x => <Block key={x} x={x} y={150} z={94} w={4} d={4} h={58} material="column" />)}
      {[117, 128, 139, 150, 161, 172].map(x => <Block key={x} x={x} y={146} z={94} w={3} d={3} h={58} material="timber" />)}
      <Block x={100} y={178} z={16} w={122} d={13} h={6} />
      <Block x={107} y={191} z={16} w={108} d={10} h={3} />
      <Block x={25} y={194} z={16} w={59} d={24} h={2} material="water" />
      <Block x={246} y={186} z={16} w={30} d={32} h={8} material="planter" />
      <Block x={251} y={191} z={24} w={20} d={22} h={12} material="green" />
      <Block x={19} y={40} z={16} w={15} d={20} h={37} material="green" />
      <Block x={262} y={55} z={16} w={15} d={27} h={47} material="green" />
      <Block x={260} y={106} z={16} w={18} d={25} h={33} material="green" />
    </div></div>
    <span className="la-maquette-concept">{en ? 'Concept model' : 'مجسّم تصوّري'}</span>
  </div>;
}
