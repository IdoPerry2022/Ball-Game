import { Vector3 } from 'three';
import {OrbitControls} from './OrbitControls.js'

// Scene Declartion
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
// This defines the initial distance of the camera, you may ignore this as the camera is expected to be dynamic
camera.applyMatrix4(new THREE.Matrix4().makeTranslation(-5, 3, 110));
camera.lookAt(0, -4, 1)


const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );


// helper function for later on
function degrees_to_radians(degrees)
{
  var pi = Math.PI;
  return degrees * (pi/180);
}


// Here we load the cubemap and pitch images

const loader = new THREE.CubeTextureLoader();
const texture = loader.load([
  'src/pitch/right.jpg',
  'src/pitch/left.jpg',
  'src/pitch/top.jpg',
  'src/pitch/bottom.jpg',
  'src/pitch/front.jpg',
  'src/pitch/back.jpg',
]);
scene.background = texture;


// Texture Loading

const ballTexture = new THREE.TextureLoader().load('src/textures/soccer_ball.jpg' );
const yellowCard = new THREE.TextureLoader().load('src/textures/yellow_card.jpg' );
const redCard = new THREE.TextureLoader().load('src/textures/red_card.jpg' );

// Lighting

const ambientLight = new THREE.AmbientLight( 0x404040 ); 
scene.add( ambientLight );

const directionalLight = new THREE.DirectionalLight( (1,0,0), 1 );
directionalLight.applyMatrix4(new THREE.Matrix4().makeRotationX(degrees_to_radians(60)));
scene.add( directionalLight );

// Goal

const goal = new THREE.Group();

const geometry = new THREE.CylinderGeometry( 0.1, 0.1, 3, 32 );
const material = new THREE.MeshPhongMaterial( {color: 'white'} );
const cylinder = new THREE.Mesh( geometry, material );
const trans = new THREE.Matrix4();
trans.makeTranslation(4.5,0,-4);
cylinder.applyMatrix4(trans);

const cylinder2 = new THREE.Mesh( geometry, material );
const trans2 = new THREE.Matrix4();
trans2.makeTranslation(-4.5,0,-4);
cylinder2.applyMatrix4(trans2);

const geometry2 = new THREE.CylinderGeometry( 0.1, 0.1, 3.4641, 32 );
const cylinder3 = new THREE.Mesh( geometry2, material );
const rot = new THREE.Matrix4();
rot.makeRotationX(degrees_to_radians(30));
cylinder3.applyMatrix4(rot);
cylinder3.applyMatrix4(trans);
const trans4 = new THREE.Matrix4();
trans4.makeTranslation(0,-0.02,-0.866);
cylinder3.applyMatrix4(trans4);

const cylinder4 = new THREE.Mesh( geometry2, material );
cylinder4.applyMatrix4(rot);
cylinder4.applyMatrix4(trans2);
cylinder4.applyMatrix4(trans4);

const geometry3 = new THREE.CylinderGeometry( 0.1, 0.1, 9, 32 );
const cylinder5 = new THREE.Mesh( geometry3, material );
const trans3 = new THREE.Matrix4();
const rot2 = new THREE.Matrix4();
rot2.makeRotationZ(degrees_to_radians(90));
cylinder5.applyMatrix4(rot2);
trans3.makeTranslation(0,1.5,-4);
cylinder5.applyMatrix4(trans3);

const geometry5 = new THREE.PlaneGeometry( 9,3.4641 );
const material3 = new THREE.MeshPhongMaterial( {color: 'gray', side: THREE.DoubleSide, opacity: 0.6, transparent: true} );
const netBack = new THREE.Mesh( geometry5, material3 );
netBack.applyMatrix4(rot);
const trans6 = new THREE.Matrix4();
trans6.makeTranslation(0,0,-4.866);
netBack.applyMatrix4(trans6);

const geometry6 = new THREE.TorusGeometry( 0.1,0.05 );
const ring = new THREE.Mesh( geometry6, material );
const rot3 = new THREE.Matrix4();
rot3.makeRotationX(degrees_to_radians(90));
ring.applyMatrix4(rot3);
const trans7 = new THREE.Matrix4();
trans7.makeTranslation(0,-1.5,0);
ring.applyMatrix4(trans7);
cylinder.add( ring );

const ring2 = new THREE.Mesh( geometry6, material );
ring2.applyMatrix4(rot3);
const trans8 = new THREE.Matrix4();
trans8.makeTranslation(0,-1.5,0);
ring2.applyMatrix4(trans8);
cylinder2.add( ring2 );

const ring3 = new THREE.Mesh( geometry6, material );
const rot4 = new THREE.Matrix4();
rot4.makeRotationX(degrees_to_radians(60));
ring3.applyMatrix4(rot4);
const trans9 = new THREE.Matrix4();
trans9.makeTranslation(0,-1.732,0);
ring3.applyMatrix4(trans9);
cylinder3.add( ring3 );

const ring4 = new THREE.Mesh( geometry6, material );
ring4.applyMatrix4(rot4);
const trans10 = new THREE.Matrix4();
trans10.makeTranslation(0,-1.732,0);
ring4.applyMatrix4(trans10);
cylinder4.add( ring4 );

const geometry7 = new THREE.BufferGeometry();
const vertices = new Float32Array([
	4.5,-1.5,-4,
	4.5,1.5,-4,
	4.5,-1.5,-5.732
]);
geometry7.setAttribute( 'position', new THREE.BufferAttribute( vertices, 3 ) );
const leftNet = new THREE.Mesh( geometry7, material3 );

const geometry8 = new THREE.BufferGeometry();
const vertices2 = new Float32Array([
	-4.5,-1.5,-4,
	-4.5,1.5,-4,
	-4.5,-1.5,-5.732
]);
geometry8.setAttribute( 'position', new THREE.BufferAttribute( vertices2, 3 ) );
const rightNet = new THREE.Mesh( geometry8, material3 );

goal.add( cylinder );
goal.add( cylinder2 );
goal.add( cylinder3 );
goal.add( cylinder4 );
goal.add( cylinder5 );
goal.add( netBack );
goal.add( rightNet );
goal.add( leftNet );

const sca = new THREE.Matrix4();
sca.makeScale(3, 3, 3);
goal.applyMatrix4(sca);

scene.add( goal );

// Ball

const geometry4 = new THREE.SphereGeometry( 0.375, 32, 16 );
const material2 = new THREE.MeshPhongMaterial( {map: ballTexture} );
const ball = new THREE.Mesh( geometry4, material2 );
const trans5 = new THREE.Matrix4();
trans5.makeTranslation(0,0,100);
ball.applyMatrix4(trans5);
scene.add( ball );

const directionalLight2 = new THREE.DirectionalLight( 0xffffff, 1 );
directionalLight2.target = goal;
directionalLight2.applyMatrix4(new THREE.Matrix4().makeRotationX(degrees_to_radians(60)));
scene.add( directionalLight2 );

// Bezier Curves
const curveLeft = new THREE.QuadraticBezierCurve3(
	new THREE.Vector3( 0, 0, 100 ),
	new THREE.Vector3( -20, 0, 50 ),
	new THREE.Vector3( 0, 0, 0 )
);

const curveCenter = new THREE.QuadraticBezierCurve3(
	new THREE.Vector3( 0, 0, 100 ),
	new THREE.Vector3( 0, 15, 50 ),
	new THREE.Vector3( 0, 0, 0 )
);

const curveRight = new THREE.QuadraticBezierCurve3(
	new THREE.Vector3( 0, 0, 100 ),
	new THREE.Vector3( 20, 0, 50 ),
	new THREE.Vector3( 0, 0, 0 )
);

// Collectible cards with textures
const geometry9 = new THREE.BoxGeometry( 1, 1, 0.1 ); 
const material4 = new THREE.MeshPhongMaterial( {map: yellowCard, side: THREE.DoubleSide}); 
const material5 = new THREE.MeshPhongMaterial( {map: redCard, side: THREE.DoubleSide} ); 

const yCard = new THREE.Mesh( geometry9, material4 );  
const yCard2 = new THREE.Mesh( geometry9, material4 );  
const yCard3 = new THREE.Mesh( geometry9, material4 );
const rCard = new THREE.Mesh( geometry9, material5 ); 
const rCard2 = new THREE.Mesh( geometry9, material5 ); 
const rCard3 = new THREE.Mesh( geometry9, material5 ); 

const u = curveRight.getPoint(0.1);
yCard.applyMatrix4(new THREE.Matrix4().makeTranslation(u.x - yCard.position.x, u.y - yCard.position.y, u.z - yCard.position.z));
const u2 = curveCenter.getPoint(0.7);
yCard2.applyMatrix4(new THREE.Matrix4().makeTranslation(u2.x - yCard2.position.x, u2.y - yCard2.position.y, u2.z - yCard2.position.z));
const u3 = curveLeft.getPoint(0.4);
yCard3.applyMatrix4(new THREE.Matrix4().makeTranslation(u3.x - yCard3.position.x, u3.y - yCard3.position.y, u3.z - yCard3.position.z));
const u4 = curveRight.getPoint(0.8);
rCard.applyMatrix4(new THREE.Matrix4().makeTranslation(u4.x - rCard.position.x, u4.y - rCard.position.y, u4.z - rCard.position.z));
const u5 = curveCenter.getPoint(0.2);
rCard2.applyMatrix4(new THREE.Matrix4().makeTranslation(u5.x - rCard2.position.x, u5.y - rCard2.position.y, u5.z - rCard2.position.z));
const u6 = curveLeft.getPoint(0.9);
rCard3.applyMatrix4(new THREE.Matrix4().makeTranslation(u6.x - rCard3.position.x, u6.y - rCard3.position.y, u6.z - rCard3.position.z));

scene.add( yCard );
scene.add( yCard2 );
scene.add( yCard3 );
scene.add( rCard );
scene.add( rCard2 );
scene.add( rCard3 );

//const controls = new OrbitControls( camera, renderer.domElement );
let curve = curveCenter;
let t = 0.0;

// Keyboard event

const handle_keydown = (e) => {
	if(e.code == "ArrowLeft"){
		if(curve == curveRight){
			curve = curveCenter;
		}
		else{
			curve = curveLeft;
		}
		
	} else if (e.code == 'ArrowRight'){
		// TODO
		if(curve == curveLeft){
			curve = curveCenter;
		}
		else{
			curve = curveRight;
		}
	}
}
document.addEventListener('keydown', handle_keydown);

let fairPlay = 0.0;
let redC = 0;
let yellowC = 0;

function animate() {

	requestAnimationFrame( animate );

	// Animation for the ball's position
	if(t < 1){
		const nextPos = curve.getPoint(t);
		ball.applyMatrix4(new THREE.Matrix4().makeTranslation(nextPos.x - ball.position.x, nextPos.y - ball.position.y, nextPos.z - ball.position.z));
		camera.position.z -= 0.02;
		ball.rotation.x -=0.15;
		t = t + 0.0002;
	}

	// Test for card-ball collision
	if(t == 0.1 && curve == curveRight){
		yellowC += 1;
	}

	if(t == 0.2 && curve == curveCenter){
		redC += 1;
	}

	if(t == 0.4 && curve == curveLeft){
		yellowC += 1;
	}

	if(t == 0.7 && curve == curveCenter){
		yellowC += 1;
	}

	if(t == 0.8 && curve == curveRight){
		redC += 1;
	}

	if(t == 0.9 && curve == curveLeft){
		redC += 1;
	}

	if(t == 1){
		fairPlay = 100 * 2 ^ (-(yellowC + 10 * redC) / 10);
		console.log(fairPlay);
	}
	
	renderer.render( scene, camera );

}
animate()