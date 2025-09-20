import React, { useRef, useEffect, useState, type JSX, use } from 'react';
import * as THREE from 'three';
import * as dat from 'dat.gui';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export default function App(): JSX.Element {
  const guiRef = useRef<dat.GUI | null>(null);
  function init()
  {

    const container = document.getElementById('webgl');
    if (!container) return;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    var scene=new THREE.Scene();
     if (!guiRef.current) {
      guiRef.current = new dat.GUI();
    }

    //scene.fog=new THREE.FogExp2(0xffffff,0.1);
   
    var box =getBox(1,1,1);
    box.position.y=box.geometry.parameters.height/2;

    var plane = getPlane(100,20);
    var lightSource=getSphere(0.1);
    

    plane.name='plane-1';
    plane.rotation.x=Math.PI/2;
    
    var light=getDirectionalLight(1);
    var intensity=1;
    light.position.y=2;
    light.position.x=1;
    light.position.z=1;
    light.intensity=intensity;
    light.target=box;
   
    guiRef.current.add(light,'intensity',0,10);
    guiRef.current.add(light.position,'y',1,10);
    guiRef.current.add(light.position,'x',-5,5);
    guiRef.current.add(light.position,'z',-5,5);

    // var light=getSpotLight(1);

    // var intensity=0.5;
    // light.position.y=2;
    // light.position.x=1;
    // light.position.z=1;
    // light.intensity=intensity;
    
    // guiRef.current.add(light,'intensity',0,10);
    // guiRef.current.add(light.position,'y',1,10);

    scene.add(box);
    scene.add(plane);
    // light.add(lightSource);
    // scene.add(light);
  
    var camera =new THREE.PerspectiveCamera(
      45,
      window.innerWidth/window.innerHeight,
      1,
      1000
    );
    
    camera.position.x=1;
    camera.position.y=2;
    camera.position.z=5;

    camera.lookAt(box.position)

    var renderer= new THREE.WebGLRenderer();
    renderer.shadowMap.enabled=true;
    renderer.setSize(window.innerWidth,window.innerHeight);
    renderer.setClearColor('rgb(120,120,120)');
    container.appendChild(renderer.domElement);

    var controls=new OrbitControls(camera,renderer.domElement);
    update(renderer,scene,camera);
    
  }

  function update(renderer,scene,camera,controls)
  {
    renderer.render(scene,camera);

    var plane=scene.getObjectByName('plane-1');
    // if(plane)
    // {
    //   plane.rotation.y+=0.01;
    //   plane.rotation.z+=0.01;
    // }

    scene.traverse(function(child){
      //child.scale.x+=0.001;
    });

    requestAnimationFrame(function()
      {
        update(renderer,scene,camera,controls);
      }
    );
  }

  function getBox(w,h,d)
  {
    var geometry=new THREE.BoxGeometry(w,h,d);
    var material=new THREE.MeshPhongMaterial(
      {
        color:'rgb(120,120,120)'
      });

    var mesh =new THREE.Mesh(geometry,material);
    mesh.castShadow=true;

    return mesh;
  }

  function getSphere(r)
  {
    var geometry=new THREE.SphereGeometry(r,32,32);
    var material=new THREE.MeshBasicMaterial(
      {
        color:'rgb(255,255,255)'
      });

    var mesh =new THREE.Mesh(geometry,material);

    return mesh;
  }

  function getPlane(w,h)
  {
    var geometry=new THREE.PlaneGeometry(w,h);
    var material=new THREE.MeshPhongMaterial(
      {
        color:'rgb(120,120,120)',
        side:THREE.DoubleSide
      }
    );

    var mesh =new THREE.Mesh(geometry,material);
    mesh.receiveShadow=true;
    return mesh;
  }

  function getPontLight(intensity)
  {
    var light=new THREE.PointLight('rgb(255,255,255)',intensity);
    light.castShadow=true;
    return light;
  }

  function getSpotLight(intensity)
  {
    var light=new THREE.SpotLight('rgb(255,255,255)',intensity);
    light.castShadow=true;
    light.angle=Math.PI/6;
    light.penumbra=0.1;
    light.decay=2;
    light.distance=50;
    return light;
  }
 
  function getDirectionalLight(intensity)
  {
    var light=new THREE.DirectionalLight('rgb(255,255,255)',intensity);
    light.castShadow=true;
    light.target.position.set(0,0,0);
    return light;
  }
 
  useEffect(() => {
    init();

    // Cleanup function
    return () => {
      if (guiRef.current) {
        guiRef.current.destroy();
        guiRef.current = null;
      }
    };
  }, []);

  return (
    <div id="webgl"></div>
  );

}
