(()=>{var Qp={Ystar0:675,shares:{C:.51,I:.19,Gc:.22,Gi:.05,X:.25,M:.22},dwellShareOfI:.27,alpha:.35,alphaG:.05,delta:.01,deltaG:.0115,KY:12,KgY:3.1,gA:.0015,popGrowthQ:.00375,uStar0:4.5,frictional:1.5,okun:.6,uAdjust:.6,mpc:.72,omega:.75,thetaC:.8,epsW:1,houseWealthEl:.1,sL:.53,payout:.4,tInc:.235,tCo:.3,tCoEffFactor:.35,gst:.1,gstCoverage:.62,otherTax:.033,transfers0:.079,ubShare0:.009,thetaI:3,accel:1.5,lambdaI:.5,etaX:.5,etaM:.6,importShares:{C:.2,I:.35,G:.1,X:.2},wcExports:.6,energyImportShare:.12,phNeg:.25,phPos:.5,phConv:.12,expAdapt:.3,expAnchor:.12,piTarget:2.5,passThrough:.2,energyCost:.03,rNeutralCash:1,spreadMortgage:2.6,spreadBusiness:2.8,spreadDeposit:-.6,rateLag:.45,taylorRho:.75,taylorPi:1.5,taylorY:.5,elb:.1,termPremium:.8,e0:.66,psiI:3,psiT:.6,fxAdj:.5,hAnchor:.05,hMomentum:.5,rentVacEl:.35,dwellLag:6,hhSize:2.55,minCapital:10.5,debt0:.35,niip0:-.36,hysteresis:0},Tu={none:{omega:1,lambdaI:1,rateLag:1,uAdjust:1,gLag:1,label:"Controlled experiment: full effect in the first quarter"},simple:{omega:.85,lambdaI:.7,rateLag:.7,uAdjust:.7,gLag:1,label:"Simple lags: most of the effect within a year"},realistic:{omega:.6,lambdaI:.4,rateLag:.3,uAdjust:.5,gLag:.5,label:"Realistic lags: monetary policy takes 1\u20132 years"}},em={foundations:{id:"foundations",label:"Foundations",lags:"simple",autonomousRBA:!1,autonomousFiscal:!1,fxFloat:!1,housing:!1,finance:!1,heterogeneity:!1,demographics:!1,regions:!1,politics:!1,hysteresis:!1,supplyShocksHitLRAS:!1,noise:0,randomEvents:!1,automaticStabilisers:!0},policymaker:{id:"policymaker",label:"Policymaker",lags:"realistic",autonomousRBA:!0,autonomousFiscal:!1,fxFloat:!0,housing:!0,finance:"simple",heterogeneity:!1,demographics:!0,regions:!1,politics:"optional",hysteresis:!1,supplyShocksHitLRAS:!0,noise:.6,randomEvents:!0,automaticStabilisers:!0},commonwealth:{id:"commonwealth",label:"Commonwealth",lags:"realistic",autonomousRBA:!0,autonomousFiscal:!1,fxFloat:!0,housing:!0,finance:"full",heterogeneity:!0,demographics:!0,regions:!0,politics:!0,hysteresis:!0,supplyShocksHitLRAS:!0,noise:1,randomEvents:!0,automaticStabilisers:!0}};function tm(i,e={}){let t=Tu[e.lags||i.lags]||Tu.simple,n=structuredClone(Qp);n.omega=t.omega,n.lambdaI=t.lambdaI,n.rateLag=t.rateLag,n.uAdjust=t.uAdjust,n.gLag=t.gLag,i.hysteresis&&(n.hysteresis=.03);for(let[s,r]of Object.entries(e.params||{}))s in n&&typeof r==typeof n[s]&&(n[s]=r);return n}var Ft=i=>i/2700,Xn=[{id:"health",label:"Healthcare",kind:"purchase",base:Ft(110),importShare:.12,lag:.6,effects:{participation:.002},note:"Hospitals, Medicare and the PBS. Mostly delivered through the states."},{id:"schools",label:"Primary & secondary schools",kind:"purchase",base:Ft(32),importShare:.05,lag:.6,effects:{humanCapital:.9,lagYears:8},note:"Raises human capital very slowly: today's students join the workforce years from now."},{id:"universities",label:"Universities",kind:"purchase",base:Ft(13),importShare:.06,lag:.6,effects:{humanCapital:1.2,lagYears:4,rnd:.3},note:"Raises skills with a 3\u20135 year lag and supports research."},{id:"vocational",label:"Vocational education (TAFE)",kind:"purchase",base:Ft(8),importShare:.05,lag:.6,effects:{humanCapital:1,lagYears:2,structuralU:-.6},note:"Fastest-acting skills programme; can reduce structural unemployment."},{id:"infrastructure",label:"Infrastructure",kind:"invest",base:Ft(22),importShare:.18,lag:.25,effects:{publicCapital:1},note:"Adds to the public capital stock. Slow to roll out; returns depend on project quality."},{id:"transport",label:"Transport",kind:"invest",base:Ft(14),importShare:.2,lag:.3,effects:{publicCapital:1},note:"Roads, rail and ports."},{id:"defence",label:"Defence",kind:"purchase",base:Ft(58),importShare:.45,lag:.5,effects:{},note:"High import content: much procurement is imported, so the domestic multiplier is small."},{id:"rnd",label:"Research & development",kind:"purchase",base:Ft(12),importShare:.1,lag:.5,effects:{rnd:1},note:"Raises productivity growth with diminishing returns."},{id:"industry",label:"Industry subsidies",kind:"purchase",base:Ft(10),importShare:.15,lag:.5,effects:{industry:1},note:"Effects depend on governance: risk of rent-seeking."},{id:"agriculture",label:"Agricultural support",kind:"purchase",base:Ft(3),importShare:.1,lag:.6,effects:{},note:""},{id:"environment",label:"Environmental protection",kind:"purchase",base:Ft(6),importShare:.1,lag:.5,effects:{emissions:-1},note:""},{id:"aid",label:"Foreign aid",kind:"purchase",base:Ft(5),importShare:.95,lag:.7,effects:{},note:"Spent overseas: almost no effect on Australian aggregate demand."},{id:"admin",label:"Public administration",kind:"purchase",base:Ft(32),importShare:.05,lag:.7,effects:{adminCapacity:1},note:"Administrative capacity affects how well other programmes are delivered."},{id:"regional",label:"Regional development",kind:"invest",base:Ft(5),importShare:.12,lag:.3,effects:{publicCapital:.6},note:""},{id:"publicHousing",label:"Public & social housing",kind:"invest",base:Ft(5),importShare:.1,lag:.25,effects:{dwellings:1},note:"Adds dwellings after construction lags."},{id:"childcare",label:"Childcare",kind:"transfer",base:Ft(14),mpc:.85,lag:1,effects:{participation:.06},note:"Raises labour force participation of parents."},{id:"pensions",label:"Age pension",kind:"transfer",base:Ft(62),mpc:.85,lag:1,effects:{ageing:1},note:"Grows automatically as the population ages."},{id:"disability",label:"Disability support (incl. NDIS)",kind:"transfer",base:Ft(60),mpc:.85,lag:1,effects:{},note:""},{id:"family",label:"Family payments & other transfers",kind:"transfer",base:Ft(77),mpc:.85,lag:1,effects:{},note:"Family Tax Benefit, Rent Assistance, carer and parenting payments."}],ti=Object.fromEntries(Xn.map(i=>[i.id,i])),nm=[{from:18200,rate:.16},{from:45e3,rate:.3},{from:135e3,rate:.37},{from:19e4,rate:.45}];function ju(){let i={};for(let e of Xn)i[e.id]=e.base;return{cashRate:3.6,rbaMode:"player",regime:"inflation_target",qe:0,forwardGuidance:0,emergencyLiquidity:!1,fxPeg:.66,purchasesAdj:0,transfersAdj:0,taxMode:"average",incomeTax:.235,spend:i,statePurchases:.146,brackets:structuredClone(nm),taxFreeThreshold:18200,medicareLevy:.02,indexBrackets:!0,companyTax:.3,gst:.1,cgtDiscount:.5,resourceRent:0,carbonPrice:0,landTax:0,stampDutySwitch:0,wealthTax:0,inheritanceTax:0,excise:1,tariff:0,ubRate:1,jobGuarantee:!1,ubi:0,fhbGrant:0,negativeGearing:!0,foreignBuyerBan:!1,planningReform:0,rentCap:!1,serviceabilityBuffer:3,dtiLimit:!1,capitalRequirement:0,nom:260,migrationMix:{skilled:.38,student:.3,family:.17,humanitarian:.07,temporary:.08},studentCap:!1,competition:0,deregulation:0,publicOwnership:0,labourReform:0,minimumWage:0,energyReform:0,automationIncentive:0,pensionAge:67,lab:{confC:0,confB:0,exports:0,importPrice:0,costs:0,productivity:0,labour:0},programmes:{infrastructure:0,training:0,research:0}}}function Ts(i){let e=i.statePurchases+i.purchasesAdj;for(let t of Xn)t.kind!=="transfer"&&(e+=i.spend[t.id]);return e+=i.programmes.infrastructure+i.programmes.training+i.programmes.research,e}function ka(i){let e=.0263;for(let t of Xn)t.kind==="invest"&&(e+=i.spend[t.id]);return e+=i.programmes.infrastructure,e}function Ec(i){let e=i.transfersAdj;for(let t of Xn)t.kind==="transfer"&&(e+=i.spend[t.id]);return e}function Qu(i){let e=i.statePurchases+Math.max(0,i.purchasesAdj),t=i.statePurchases*.08+Math.max(0,i.purchasesAdj)*.1;for(let n of Xn)n.kind!=="transfer"&&(e+=i.spend[n.id],t+=i.spend[n.id]*n.importShare);return e>0?t/e:.1}var im=[.016666666666666666,.025,.008333333333333333,.025,0],Au=[5e-5,1e-4,38e-5,.0015,.0098],sm=[0,.68,.845,.68,.14],rm={skilled:{label:"Skilled",age:[.07,.15,.75,.03,0],part:1.05,skill:1.2},student:{label:"International students",age:[0,.75,.25,0,0],part:.6,skill:1,exports:!0},family:{label:"Family",age:[.2,.1,.5,.1,.1],part:.85,skill:.95},humanitarian:{label:"Humanitarian",age:[.25,.25,.45,.04,.01],part:.7,skill:.85},temporary:{label:"Temporary work visas",age:[0,.4,.6,0,0],part:1.15,skill:1}};function am(i=27.6){return[.18,.125,.41,.115,.17].map(e=>e*i)}function om(i,e,t,n=1.55){let s=i.slice(),r=n*t.fertility*.0171*s[2]/4,o=0,l=s.map((p,y)=>p*(1-Au[y]));for(let p=0;p<s.length;p++)o+=s[p]*Au[p];for(let p=0;p<s.length-1;p++){let y=l[p]*im[p];l[p]-=y,l[p+1]+=y}l[0]+=r;let a=e.migrationMix||{},c=Object.values(a).reduce((p,y)=>p+y,0)||1,h=e.nom/1e3/4*t.migration;e.studentCap&&(h-=e.nom/1e3/4*(a.student/c)*.4);let u=0,d=0,f=0;for(let[p,y]of Object.entries(a)){let g=rm[p];if(!g)continue;let m=h*y/c*(p==="student"&&e.studentCap?.6:1);g.age.forEach((v,b)=>{l[b]+=m*v}),u+=m*g.skill,d+=m*g.part,g.exports&&(f+=m)}return{cohorts:l,births:r,deaths:o,nom:h,skillMix:h>0?u/h:1,partMix:h>0?d/h:1,students:f}}function ed(i,e=1,t=0,n=67){let s=0,r=[...sm];return r[2]=Math.min(.93,r[2]*(1+t)),r[3]=Math.min(.85,r[3]*(1+(n-67)*.04)),r[4]=Math.max(.05,r[4]*(1+(n-67)*.08)),i.forEach((o,l)=>{s+=o*r[l]}),s*e}function lm(i,e){let t=e/2.55/.97,n=i.idw0/i.costPerDwelling0;return{H:100,R:100,S:t,hMom:.008,Dh:i.Dh0,Cc:100,pipeline:Array(6).fill(n),hFund:100,vacancy:3,approvals:n,H4:[100/1.05,100/1.036,100/1.024,100/1.012],yIdx:1,yG:i.gTrend-.00375+.025/4,capacity:1}}function td(i,e,t){let n=i-e+4.6;return t.negativeGearing||(n+=.35),n+=(.5-t.cgtDiscount)*.5,n+=t.landTax*.9,Math.max(2.5,n)}function Ru(i,e,t){return i*(e+t)/100}function cm(i,e,t,n,s,r){let o=i.housing,l=o.R/100/(o.yIdx??1),a=Math.pow(l,-.25),c=e.pop/t.hhSize*a,h=i.pop/t.hhSize*(o.headship??1),u=o.pipeline[0],d=(n.spend.publicHousing-.00185)*e.Ystar/r.costPerDwelling0*.6,f=o.vacancy??3,p=.001+8e-4*Math.max(0,f-2*3),y=o.S*(1-p)+u+Math.max(-.004,d*.25),g=Math.max(.2,(1-c/y)*100),m=o.yIdx??1,v=o.yG??r.gTrend-t.popGrowthQ+t.piTarget/400,b=n.rentCap?.4:1,_=Math.log(100*m)-.06*(g-3)*b,T=v+.1*b*(_-Math.log(o.R))+t.rentVacEl/100*(3-g)*b;n.rentCap&&(T=Math.min(T,e.piE/400+.005));let A=o.R*Math.exp(T),P=e.creditFactor,I=r.Dh0/r.ydAnnualNom0,S=(o.Dh??r.Dh0)/Math.max(1e-9,i.Yd*i.P/100*4),x=r.neutralCash+t.spreadMortgage,E=Ru(S,e.mortgage,n.serviceabilityBuffer),R=Ru(I,x,3),L=Math.pow(P,1.2)*Math.exp(-2*(E-R));n.dtiLimit&&(L*=Math.exp(-2*Math.max(0,S-1.9))),L=Math.max(.3,L);let U=td(e.mortgage,e.piE,n),B=100*(A/100)*Math.exp(-.12*(U-r.hK))*Math.pow(L,.5)*s.housing;B*=1+n.fhbGrant*.0012,n.foreignBuyerBan&&(B*=.985),B*=1+.004*(n.qe||0);let G=Math.log(o.H),V=t.hAnchor*(Math.log(B)-G)+t.hMomentum*o.hMom+v*(1-t.hMomentum),H=Math.max(-.08,Math.min(.08,V)),te=o.H*Math.exp(H),oe=e.Pe*Math.pow(e.Ystar/e.pop/(r.Y0/r.pop0),.6)*Math.pow(Math.max(.5,i.Idw/(r.idw0*e.Ystar/r.Y0)),.3),fe=Math.min(1,(e.t-(e.planningStart??e.t))/16),Ie=(n.planningReform||0)*fe,ze=te/100/m*Math.exp(.1*Ie),ye=.12*(1+1.2*Ie),de=c/(1-3/100)*Math.pow(Math.max(.3,ze),ye),Y=.8*(o.hhG??Math.max(0,c-h))+.2*(c-h),ne=o.pipeline.length,me=o.pipeline.reduce((ge,Ne)=>ge+Ne,0),De=de+ne*Y/(1-3/100)+ne*p*y-y-me,k=p*y+Math.max(0,Y)/(1-3/100),he=(k+.05*De)*Math.pow(P,.5)*s.confB,Me=Math.max(.2*k,.002,he)*r.costPerDwelling0*(oe/e.Pe),N=i.Idw+.5*(Math.min(Me,.16*e.Ystar)-i.Idw),J=N/(r.costPerDwelling0*oe/e.Pe),Q=[...o.pipeline.slice(1),J],q=te/100/m,Z=(o.hSmooth??q)+.03*(q-(o.hSmooth??q)),ae=Math.pow(q/Z,t.houseWealthEl),ce=[...o.H4.slice(1),o.H];return{H:te,R:A,S:y,Cc:oe,hSmooth:Z,hMom:H,pipeline:Q,vacancy:g,hFund:B,uc:U,Idw:N,houseTerm:ae,approvals:J,H4:ce,Dh:o.Dh,completions:u,yIdx:m,yG:v,capacity:L,hhG:Y,headship:a}}function hm(i,e,t,n,s,r,o){let l=o.HW0*i.H/100*i.S/o.S0,a=n.Yd*t.P/100*4,c=i.yG+(i.S/e.S-1),h=o.ltv0*i.capacity,u=i.Dh*(1-.02)+(.02+c)*h*l,d=u/a*100,f=u*t.mortgage/100/a,p=a/o.ydAnnualNom0/(t.pop/o.pop0),y=Math.log(p)-Math.log(i.yIdx),g=i.yG+.03*y,m=i.yIdx*Math.exp(i.yG+.15*y),v=7.8*(i.H/100)/p,b=100/(1+Math.exp(-(f*100-13)/1.6))*.55,_=28*(i.R/100)/p;return{...i,Dh:u,dsr:f*100,dti:d,priceToIncome:v,mortgageStress:b,rentToIncome:_,housingWealth:l,yIdx:m,yG:g,ltvTarget:h}}function um(i){return{capital:i.bankCapital0,capRatio:12.5,arrears:.9,risk:.5,fsi:18,Db:i.Db0,deposits:i.deposits0,lossRate:0,calm:12,creditFactor:1,stressSpread:0,insolvency:100,vintage:.5}}function dm(i,e,t){if(!t)return{creditFactor:1,stressSpread:0};let n=Math.max(0,10.5+e.capitalRequirement-i.capRatio),s=1+.25*(i.risk-.5)-.06*(e.serviceabilityBuffer-3)-(e.dtiLimit?.06:0)-.18*n+.04*(e.deregulation||0);e.emergencyLiquidity&&(s+=.04),s=Math.max(.55,Math.min(1.35,s));let r=-.5*(i.risk-.5)+.02*Math.max(0,i.fsi-30)+.25*n;return e.emergencyLiquidity&&(r*=.5),{creditFactor:s,stressSpread:Math.max(-.4,Math.min(4,r))}}function fm(i,e,t,n,s,r,o,l){let a={...i},c=r.deregulation||0,h=(n?n.Dh:l.Dh0*e.P/100)+i.Db,u=i.Db*(1+.6*(t.I/Math.max(1,e.prevI)-1)+e.piE/400*.8),d=n?n.dsr:11,f=n?Math.max(0,-Math.log(n.H/n.H4[0])*100):0,p=(i.vintage??i.risk)+.06*(i.risk-(i.vintage??i.risk));a.vintage=p;let y=n?Math.max(.5,n.dti/185):1,g=Math.pow(y,2)*(1+3*Math.max(0,p-.5)),m=.6+(.22*Math.max(0,t.u-4)+.35*Math.max(0,d-11)+.06*f+.15*Math.max(0,e.businessRate-8))*g;a.arrears=i.arrears+.35*(m-i.arrears);let v=.3+.025*f;a.lossRate=a.arrears/100*v*.25;let b=.018/4*(1+.15*(i.risk-.5))-.3*Math.max(0,e.stressSpreadApplied)/400,_=h*b*.5-h*a.lossRate,T=h*.42,A=10.5+(r.capitalRequirement||0)+2-1*Math.max(0,c),P=i.capital-A/100*T,I=Math.max(0,_)*(i.capRatio>A?.9:.25)+Math.max(0,P)*.05,S=i.capital+_-I;a.capital=Math.max(.01*T,S),a.capRatio=a.capital/T*100;let x=a.arrears<1.2&&f<2&&t.u<6;a.calm=x?i.calm+1:Math.max(0,i.calm-4);let E=Math.min(.95,.32+.33*(1-Math.exp(-a.calm/24))+.15*Math.max(0,c)+.05*Math.min(0,c))-.08*Math.max(0,a.arrears-1.5);a.risk=i.risk+(o==="full"?.08:.04)*(E-i.risk),a.Db=u,a.deposits=i.deposits+(h-(i.loans??h))*.92+e.deficitNom*.25,a.loans=h;let R=i.loans?(h/i.loans-1)*400:6;a.creditGrowth=R;let L=10+9*Math.max(0,a.arrears-.8)+2.5*Math.pow(Math.max(0,a.arrears-2.5),2)+6*Math.max(0,12-a.capRatio)+1.2*f+2.5*Math.max(0,e.stressSpreadApplied)+.4*Math.max(0,R-9);return a.fsi=Math.max(0,Math.min(100,.5*i.fsi+.5*L)),a.insolvency=i.insolvency*.7+.3*(100+12*Math.max(0,-e.gapLevel)+6*Math.max(0,e.businessRate-7)+8*Math.max(0,a.fsi-30)/10),a}var nd=[];for(let i=0;i<24;i++){let e=(i+.5)/24;nd.push(pm(e))}function pm(i){let e=[-39.6968302866538,220.946098424521,-275.928510446969,138.357751867269,-30.6647980661472,2.50662827745924],t=[-54.4760987982241,161.585836858041,-155.698979859887,66.8013118877197,-13.2806815528857],n=[-.00778489400243029,-.322396458041136,-2.40075827716184,-2.54973253934373,4.37466414146497,2.93816398269878],s=[.00778469570904146,.32246712907004,2.445134137143,3.75440866190742],r=.02425,o,l;return i<r?(o=Math.sqrt(-2*Math.log(i)),(((((n[0]*o+n[1])*o+n[2])*o+n[3])*o+n[4])*o+n[5])/((((s[0]*o+s[1])*o+s[2])*o+s[3])*o+1)):i>1-r?(o=Math.sqrt(-2*Math.log(1-i)),-(((((n[0]*o+n[1])*o+n[2])*o+n[3])*o+n[4])*o+n[5])/((((s[0]*o+s[1])*o+s[2])*o+s[3])*o+1)):(o=i-.5,l=o*o,(((((e[0]*l+e[1])*l+e[2])*l+e[3])*l+e[4])*l+e[5])*o/(((((t[0]*l+t[1])*l+t[2])*l+t[3])*l+t[4])*l+1))}var mm=68e3,gm=.72;function ym(i,e,t=1){let n=e.taxFreeThreshold*t,s=0,r=e.brackets.map((o,l)=>({from:l===0?Math.max(n,o.from*t):o.from*t,rate:o.rate}));for(let o=0;o<r.length;o++){let l=r[o].from,a=o+1<r.length?r[o+1].from:1/0;i>l&&(s+=(Math.min(i,a)-l)*r[o].rate)}return i>27e3*t&&(s+=i*e.medicareLevy),s}function Rc(i,e=1){let t=i.indexBrackets?e:1,n=0,s=0,r=[];for(let o=0;o<24;o++){let l=mm*e*Math.exp(gm*nd[o]),a=ym(l,i,t);n+=l,s+=a,r.push({y:l,t:a,rate:a/l})}return{avg:s/n,bins:r}}function Cc(i,e){return i<0?e.phNeg*i:e.phPos*i+e.phConv*i*i}var Pn=(i,e,t)=>Math.max(e,Math.min(t,i));function xm(i,e,t){let n={},s=i.Ystar0;n.Y0=s,n.gTrend=i.gA/(1-i.alpha)+i.popGrowthQ,n.A0=1,n.pop0=27.6,n.cohorts0=am(n.pop0),n.LF0=ed(n.cohorts0),n.L0=n.LF0*(1-i.uStar0/100);let r=i.shares.I;n.ibus=r*(1-i.dwellShareOfI),n.idwShare=r*i.dwellShareOfI,n.idw0=n.idwShare*s,n.costPerDwelling0=n.idw0/.045,n.K0=n.ibus*s/(i.delta+n.gTrend);let o=ka(e);n.Kg0=o*s/(i.deltaG+n.gTrend),n.X0=i.shares.X;let l=Qu(e),a=Ts(e);n.mu=i.shares.M/(i.importShares.C*i.shares.C+i.importShares.I*r+l*a+i.importShares.X*i.shares.X),n.tradeStateBase=0,n.bracketAvg0=Rc(e,1).avg,n.taxScale=i.tInc/n.bracketAvg0,n.stateTax=Math.max(0,e.statePurchases-e.gst*i.gstCoverage*i.shares.C),n.stateTaxHH=.6*n.stateTax,n.stateTaxBiz=.4*n.stateTax;let c=s,h=i.sL*c,u=c-h,d=e.companyTax*i.tCoEffFactor*u;{let g=ju(),m=g.companyTax*i.tCoEffFactor*u,v=i.tInc*h+.5*i.tInc*i.payout*(u-m-n.stateTaxBiz*c)+m+i.otherTax*c+(g.tariff||0)/100*i.shares.M*c,b=(Ts(g)-g.statePurchases)*c+Ec(g)*s+i.ubShare0*s;n.fedOther=Math.max(0,(v-b)/s-.001)}let f=Ec(e)*s+i.ubShare0*s+n.fedOther*s,p=h*(1-i.tInc)+i.payout*(u-d-n.stateTaxBiz*c)*(1-.5*i.tInc)+f-(i.otherTax+n.stateTaxHH)*c;n.Yd0=p;let y=i.omega+(1-i.omega)/(1+n.gTrend);return n.cA=(i.shares.C*s-i.mpc*p*y)/s,n.rNC=i.rNeutralCash+i.spreadMortgage,n.rNI=i.rNeutralCash+i.spreadBusiness,n.neutralCash=i.rNeutralCash+i.piTarget,n.diff0=n.neutralCash-3.25,n.HW0=11e3,n.ydAnnualNom0=p*4,n.Dh0=1.85*p*4,n.ltv0=n.Dh0/n.HW0,n.S0=n.pop0/i.hhSize/.97,n.hK=td(i.rNeutralCash+i.piTarget+i.spreadMortgage,i.piTarget,e),n.hRealTrend=g=>Math.exp(.0018*g),n.Db0=1*s*4*.5,n.deposits0=(n.Dh0+n.Db0)*.95,n.bankCapital0=(n.Dh0+n.Db0)*.42*.125,n.debt0=i.debt0*s*4,n.niip0=i.niip0*s*4,n.mixX0=1,n.mixM0=1,n}function id(i,e,t,n,s){let r=i.ind,o=e.regime,l=r.cpi,a=i.gapEst??i.gap,c=.5*l+.5*(i.piE+Cc(a,t)*.5),h;o==="ngdp_level"?h=n.neutralCash+1.2*(i.ngdpGap??0)+.3*(c-t.piTarget):o==="money_growth"?h=i.cash+.25*((r.moneyGrowth??6)-6):o==="fx_peg"?h=s.worldRate+.5+.8*(i.fsi>40?1:0):(h=n.neutralCash+t.taylorPi*(c-t.piTarget)+t.taylorY*a,i.fsi>45&&(h-=.03*(i.fsi-45)));let u=t.taylorRho*i.cash+(1-t.taylorRho)*h;return o!=="money_growth"&&(u=Math.round(u*4)/4),Pn(u,t.elb,18)}function vr(i,e,t,n){let s=i.p,r=i.profile,o=i.cal,l=e.t+1,a={t:l,env:n,pol:t,profile:r,p:s,cal:o},c=t.lab||{};if(r.demographics){let de=om(e.cohorts,t,n,e.fertility??1.55);a.cohorts=de.cohorts,a.births=de.births,a.deaths=de.deaths,a.nomQ=de.nom,a.students=de.students,a.pop=de.cohorts.reduce((me,De)=>me+De,0);let Y=t.spend.childcare/Xn.find(me=>me.id==="childcare").base-1,ne=(1+.15*(de.partMix-1)*(de.nom*4/.26)*.15)*(1-Math.min(.06,(t.ubi||0)/4e5));a.LF=ed(de.cohorts,ne*(1+(c.labour||0)),.06*Y,t.pensionAge),a.skillMix=de.skillMix}else a.pop=e.pop*(1+s.popGrowthQ),a.cohorts=e.cohorts,a.LF=e.LF*(1+s.popGrowthQ)*(1+(c.labour||0))/(1+(e.labLabour||0)),a.skillMix=1;a.labLabour=c.labour||0;let h=e.HC,u=e.hcPipe.slice(),d=u.shift()||0;u.push(0),h+=d;for(let de of Xn){if(!de.effects.humanCapital)continue;let Y=t.spend[de.id]/de.base-1,ne=Math.round(de.effects.lagYears*4),me=12e-5*de.effects.humanCapital*Math.sign(Y)*Math.log(1+Math.abs(Y));for(let De=0;De<8;De++)ne+De<u.length&&(u[ne+De]+=me/8*(1+(i.lecturerHC||0)))}if(t.programmes.training>0){let de=.0045*Math.log(1+t.programmes.training/.0037);for(let Y=0;Y<8;Y++)u[6+Y]+=de/8/8}r.demographics&&(h+=6e-4*(a.skillMix-1)*Math.min(2,(a.nomQ||0)*4/.26)),a.HC=h,a.hcPipe=u;let f=t.spend.rnd/Xn.find(de=>de.id==="rnd").base-1+.3*(t.spend.universities/Xn.find(de=>de.id==="universities").base-1),p=t.programmes.research>0?Math.log(1+t.programmes.research/.0037)*45e-5:0,y=s.gA+35e-5*Math.sign(f)*Math.log(1+Math.abs(f))*(i.spillover??1)+p,g=e.A*(1+y),m=i.reformLevel(e,t);a.reformTarget=m.target,a.reformLevel=e.reformLevel+.06*(m.target-e.reformLevel),a.A=g;let v=r.supplyShocksHitLRAS||n.prodLevel>0?n.prodLevel:0;a.Aeff=g*(1+v)*(1+a.reformLevel)*(1+(c.productivity||0));let b=r.subgameFeedback?i.feedback||{}:null;b&&(a.supplyLoss=Pn((n.supplyLoss||0)+(b.supplyLoss||0),0,.5),a.supplyLoss&&(a.Aeff*=1-a.supplyLoss)),a.K=(1-s.delta)*e.K+e.Ibus;let _=i.infraEfficiency(e,t);a.Kg=(1-s.deltaG)*e.Kg+e.Gi*_;let T=e.uStar,A=i.uStarTarget(e,t,n);T+=.05*(A-e.uStarBase),a.uStarBase=e.uStarBase+.05*(A-e.uStarBase),r.hysteresis&&s.hysteresis>0?a.uStarHyst=(e.uStarHyst||0)+s.hysteresis*Math.max(0,e.u-e.uStar-1)-.04*(e.uStarHyst||0):a.uStarHyst=0,a.uStar=Pn(a.uStarBase+a.uStarHyst+n.structuralU*0+(e.techU||0),1.5,15),a.techU=(e.techU||0)*.985+n.structuralU;let P=a.LF*(1-a.uStar/100)*a.HC;a.Ystar=o.Y0*(a.Aeff/o.A0)*Math.pow(a.K/o.K0,s.alpha)*Math.pow(P/o.L0,1-s.alpha)*Math.pow(a.Kg/o.Kg0,s.alphaG),a.Ytrend=o.Y0*Math.pow(1+o.gTrend,l),a.xScale=e.Ystar;let I=s.expAnchor*(e.credibility??1);a.piE=e.piE+s.expAdapt*(e.piQ-e.piE)+I*(s.piTarget-e.piE),a.Pe=e.P*(1+a.piE/400),a.N=e.N*(1+(s.piTarget+(s.anchorDrift??.85)*(a.piE-s.piTarget))/400);let S=r.finance?dm(e.finance,t,r.finance):{creditFactor:1,stressSpread:0};a.creditFactor=S.creditFactor;let x=r.autonomousRBA&&t.rbaMode==="auto";a.cash=x?id(e,t,s,o,n):Pn(t.cashRate,0,25),a.rbaAuto=x;let E=n.spread+S.stressSpread;a.stressSpreadApplied=E;let R=(t.qe||0)*.03;a.mortgage=a.cash+s.spreadMortgage+E*.8+(t.serviceabilityBuffer-3)*0,a.businessRate=a.cash+s.spreadBusiness+E-R,a.depositRate=Math.max(0,a.cash+s.spreadDeposit);let L=(t.forwardGuidance||0)*.35,U=Pn(s.rateLag*(1+Math.abs(t.forwardGuidance||0)*.5),0,1);if(a.rEffC=e.rEffC+U*(a.mortgage-a.piE-L-e.rEffC),a.rEffI=e.rEffI+U*(a.businessRate-a.piE-L-e.rEffI),a.Pw=e.Pw*(1+n.worldInfl/400),a.mixX=s.wcExports*n.commodityPrice+(1-s.wcExports),a.mixM=s.energyImportShare*n.energy+(1-s.energyImportShare),a.tot=a.mixX/a.mixM,t.regime==="fx_peg"&&r.fxFloat)a.e=t.fxPeg;else if(r.fxFloat){let de=a.cash-n.worldRate-o.diff0,Y=Math.log(s.e0)+(i.psiI??s.psiI)/100*de+s.psiT*Math.log(a.tot)-.0015*Math.max(0,(e.fsi||0)-30)-.15*Math.tanh(Math.max(0,(e.ind.debtGDP||35)-80)/250)-.002*(t.qe||0);a.e=Math.exp((1-s.fxAdj)*Math.log(e.e)+s.fxAdj*Y+(n.ar.r,0))}else a.e=e.e;a.qBase=a.e/s.e0*(a.Pe/100)/(a.Pw/100)/(e.qNorm??1),a.exportDemand=(.6*n.commodityDemand+.2*n.worldDemand+.2*n.servicesX*n.worldDemand)*(1+(c.exports||0))*(1-.004*Math.max(0,(t.tariff||0)-5)),r.demographics&&a.students!==void 0&&(a.exportDemand*=1+.2*.35*(a.students*4/(.26*.3)-1)*.25),b&&b.X&&(a.exportDemand*=1+Pn(b.X,-.2,.2)),a.Pm=a.Pw/100*a.mixM/(a.e/s.e0)*(1+(t.tariff||0)/100)*(1+(c.importPrice||0)),a.Px=a.Pw/100*a.mixX/(a.e/s.e0);let B=Math.log(n.energy/(e.energy||1)),G=Math.log(a.Pm/e.Pm)*400-a.piE,V=n.cost+s.energyCost*400*B+s.passThrough*G+n.costNoise;V+=(t.gst-e.gstRate)*s.gstCoverage*400*.9,V+=((t.carbonPrice||0)-(e.carbonPrice||0))*.012*4,V+=((t.minimumWage||0)-(e.minimumWage||0))*.03*4,V+=((t.excise||1)-(e.excise||1))*s.otherTax*400*.8,V+=(c.costs||0)*400-(e.labCosts||0)*400,a.labCosts=c.costs||0,a.cost=V,a.energy=n.energy,a.prevI=e.I,a.realIncomeGrowthPrev=e.ind.realYdGrowthQ??o.gTrend,a.planningStart=e.planningStart,r.housing?(a.housing=cm(e,a,s,t,n,o),a.houseTerm=a.housing.houseTerm,a.Idw=a.housing.Idw):a.houseTerm=1;let H=Math.pow((1-t.companyTax)/.7,.8),te=1-.003*Math.max(0,(e.fsi||0)-25)-.02*Math.abs(a.reformLevel-a.reformTarget)*10,oe=n.confB*(1+(c.confB||0)),fe=o.ibus*a.Ystar*oe*(1-s.thetaI*(a.rEffI-o.rNI)/100)*(1+s.accel*e.gap/100)*H*te*Math.pow(a.creditFactor,.3)*(1-.15*Math.max(0,t.wealthTax||0));if(a.Ibus=e.Ibus+s.lambdaI*(Math.max(.2*o.ibus*a.Ystar,fe)-e.Ibus),!r.housing){let de=o.idwShare*a.Ystar*Math.pow(oe,.5)*(1-s.thetaI*1.2*(a.rEffC-o.rNC)/100)*(1+.5*s.accel*e.gap/100);a.Idw=e.Idw+s.lambdaI*(de-e.Idw)}b&&b.Idw&&(a.Idw*=1+Pn(b.Idw,-.2,.2)),a.I=a.Ibus+a.Idw;let Ie=Ts(t),ze=ka(t);a.gShare=e.gShare+s.gLag*(Ie-e.gShare),a.giShare=e.giShare+Math.min(1,s.gLag*.6)*(ze-e.giShare),a.G=a.gShare*a.Ystar,a.Gi=Math.min(a.G,a.giShare*a.Ystar),a.gImport=Qu(t);let ye=n.confC*(1+(c.confC||0));return a.rateTermC=1-s.thetaC*(a.rEffC-o.rNC)/100,a.cMult=ye*a.rateTermC*a.houseTerm*(1+n.demandNoise),b&&b.C&&(a.cMult*=1+Pn(b.C,-.05,.05)),a.YdPrev=e.Yd,t.taxMode==="brackets"?(a.wageIndex=e.wageIndex,a.tInc=Rc(t,a.wageIndex).avg*o.taxScale):a.tInc=t.incomeTax,a.tCoEff=t.companyTax*s.tCoEffFactor,a.otherTaxRate=s.otherTax*(t.excise??1),a.trShare=Ec(t),a.ubBase=s.ubShare0*(t.ubRate??1)/s.uStar0,a.ubiReal=(t.ubi||0)*205e5/1e9/4/(e.P/100),a.lumpTaxes=i.lumpTaxes(e,t),a.mpcEff=i.mpcEffective(e,t,a),a.uPrev=e.u,a.jg=!!t.jobGuarantee,a}function Ua(i,e,t){let n=i.p,s=i.cal,r=i.pol,o=i.Ystar,l=(e/o-1)*100,a=i.uStar-n.okun*l,c=i.uPrev+n.uAdjust*(a-i.uPrev),h=0;if(i.jg){let L=n.frictional+.8;c>L&&(h=(c-L)/100*i.LF*1e6*52e3/1e9/4/(t/100)*.9,c=L+(c-L)*.1)}let u=i.qBase*(t/i.Pe),d=i.N/t,f=Math.pow(d,n.epsW),p=s.X0*i.xScale*i.exportDemand*Math.pow(u,-n.etaX),y=i.G+h,g=i.ubBase*o*Math.max(.5,c),m=i.trShare*o+g+i.ubiReal+s.fedOther*o,v=i.mixX/u,b=i.mixM/u,_=n.sL*e,T=i.I,A=.51*o,P=.22*o,I=0,S=0,x=0,E=0,R=0;for(let L=0;L<4;L++){I=(v-1)*p-(b-1)*P;let U=e+I;x=U-_,R=(r.resourceRent||0)*Math.max(0,(i.mixX-1)/u*p*.8),E=i.tCoEff*x+R,S=_*(1-i.tInc)+n.payout*(x-E-s.stateTaxBiz*U)*(1-.5*i.tInc)+m-(i.otherTaxRate+s.stateTaxHH)*U-i.lumpTaxes;let B=s.cA*o+i.mpcEff*(n.omega*S+(1-n.omega)*i.YdPrev);A=i.cMult*f*B,P=s.mu*Math.pow(u,n.etaM)*(n.importShares.C*A+n.importShares.I*T+i.gImport*y+n.importShares.X*p)*(1-.01*(r.tariff||0))}return{C:A,I:T,G:y,Gjg:h,X:p,M:P,Y:A+T+y+p-P,TT:I,Yd:S,Pi:x,Tco:E,rrt:R,TR:m,ub:g,u:c,q:u,tx:v,tm:b,W:_}}function Cu(i,e){let t=i.Ystar;for(let n=0;n<60;n++){let s=Ua(i,t,e).Y;if(Math.abs(s-t)<1e-8*t){t=s;break}t=s}return t}function uc(i,e){let t=(Cc(e,i.p)+i.cost)/400;return i.Pe*(t>-.5?1+t:.5*Math.exp(2*(t+.5)))}function _r(i){let e=-40,t=30,n=c=>Cu(i,uc(i,c))-i.Ystar*(1+c/100),s=n(e),r=n(t);if(s*r>0){let c=Math.abs(s)<Math.abs(r)?e:t;return{g:c,P:uc(i,c),Y:i.Ystar*(1+c/100)}}for(let c=0;c<60;c++){let h=.5*(e+t),u=n(h);if(u*s>0?(e=h,s=u):t=h,t-e<1e-9)break}let o=.5*(e+t),l=uc(i,o),a=Cu(i,l);return{g:o,P:l,Y:a}}function Iu(i,e,t,n){let s=i.p,r=i.profile,o=i.cal,l=t.pol,a=Ua(t,n.Y,n.P),c={t:t.t,P:n.P,Y:a.Y,gap:(a.Y/t.Ystar-1)*100,C:a.C,I:a.I,Ibus:t.Ibus,Idw:t.Idw,G:a.G,Gi:t.Gi,X:a.X,M:a.M,Yd:a.Yd,TT:a.TT,A:t.A,K:t.K,Kg:t.Kg,HC:t.HC,hcPipe:t.hcPipe,LF:t.LF,pop:t.pop,cohorts:t.cohorts,uStar:t.uStar,uStarBase:t.uStarBase,uStarHyst:t.uStarHyst,techU:t.techU,Ystar:t.Ystar,reformLevel:t.reformLevel,piE:t.piE,Pe:t.Pe,N:t.N,cash:t.cash,rEffC:t.rEffC,rEffI:t.rEffI,mortgage:t.mortgage,businessRate:t.businessRate,depositRate:t.depositRate,e:t.e,Pw:t.Pw,Pm:t.Pm,Px:t.Px,energy:t.energy,qNorm:e.qNorm,gShare:t.gShare,giShare:t.giShare,gstRate:l.gst,carbonPrice:l.carbonPrice||0,minimumWage:l.minimumWage||0,excise:l.excise??1,labLabour:t.labLabour,labCosts:t.labCosts,fertility:e.fertility??1.55,planningStart:l.planningReform>0?e.planningStart??t.t:void 0,wageIndex:e.wageIndex,credibility:e.credibility??1,rbaAuto:t.rbaAuto};c.u=Pn(a.u,.5,40),c.piQ=(n.P/e.P-1)*400,c.emp=c.LF*(1-c.u/100);let h=n.P/100,u=h*(a.C+a.I+a.G)+h*a.tx*a.X-h*a.tm*a.M;c.nomGDP=u;let d=a.Y+a.TT;c.wageIndex=e.wageIndex*(h*s.sL*a.Y/c.emp/(e.P/100*s.sL*e.Y/e.emp));let f=t.tInc*a.W+.5*t.tInc*s.payout*(a.Pi-a.Tco-o.stateTaxBiz*d),p=a.Tco,y=t.otherTaxRate*d,g=(l.tariff||0)/100*a.M,m=i.emissions(e,t,a),v=(l.carbonPrice||0)*m/1e3/4/h,b=t.lumpTaxes,_=l.gst*s.gstCoverage*a.C,T=Math.max(0,l.publicOwnership||0)*.012*a.Y,A=f+p+y+g+v+b+T,P=a.G-l.statePurchases*t.Ystar*(t.gShare/Ts(l)),I=a.TR,S=e.avgDebtRate+.05*(e.bond10-e.avgDebtRate),x=S/100/4*e.debt,E=A*h,R=(P+I)*h+x;c.revenue=E,c.fedSpending=R,c.interest=x,c.balance=E-R,c.primaryBalance=c.balance+x,c.debt=e.debt-c.balance,c.avgDebtRate=S,c.stateBalance=(_+o.stateTax*d-l.statePurchases*t.Ystar)*h,c.taxBreakdown={income:f*h,company:p*h,other:y*h,tariffs:g*h,carbon:v*h,wealthLand:b*h,gst:_*h,dividends:T*h},c.emissions=m;let L=u+e.nomGDP+(e.nomGDP2??e.nomGDP)+(e.nomGDP3??e.nomGDP);c.nomGDP2=e.nomGDP,c.nomGDP3=e.nomGDP2??e.nomGDP;let U=c.debt/L*100;c.debtWriteOff=0,U>250&&(c.debtWriteOff=c.debt*.45,c.debt-=c.debtWriteOff,U*=.55,c.restructured=!0);let B=.035*Math.max(0,U-60)+.0012*Math.pow(Math.max(0,U-90),2);c.bond10=Pn(.5*t.cash+.5*o.neutralCash+s.termPremium+B-(l.qe||0)*.03+.15*(t.piE-s.piTarget),.2,30);let G=h*(a.tx*a.X-a.tm*a.M),V=-(t.env.worldRate+1.2)/100/4*Math.max(0,-e.niip)+t.env.worldRate/100/4*Math.max(0,e.niip);c.tradeBalance=G,c.netPrimaryIncome=V,c.currentAccount=G+V,c.niip=e.niip+c.currentAccount,c.gni=u+V,r.housing?(t.P=n.P,c.housing=hm(t.housing,e.housing,t,a,s,l,o)):c.housing=e.housing,t.gapLevel=c.gap,t.deficitNom=-c.balance,t.P=n.P,r.finance?c.finance=fm(e.finance,t,{...a,u:c.u},r.housing?c.housing:null,s,l,r.finance,o):c.finance=e.finance,c.fsi=r.finance?c.finance.fsi:0,c.gapEst=c.gap+.6*(e.gapErr??0),c.gapErr=.9*(e.gapErr??0)+.3*i.noiseDraw("gapErr",t.t),c.ngdpPath=(e.ngdpPath??u)*(1+.05/4),c.ngdpGap=(u/c.ngdpPath-1)*100;let H=(n.P/i.priceLag(3)-1)*100;if(r.id!=="foundations"){let te=Math.abs(H-s.piTarget);c.credibility=Pn((e.credibility??1)+(te>2?-.03*(te-2):.01),.3,1)}return c.restructured&&(c.credibility=Math.max(.3,(c.credibility??1)*.6)),c.Pm=t.Pm,c.Px=t.Px,c.tot=t.tot,c.d=a,c.ctxCost=t.cost,c.ctxPe=t.Pe,c}function vm(i){let e=1779033703^i.length;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),3432918353),e=e<<13|e>>>19;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^=e>>>16)>>>0}function dc(i){i|=0,i=i+2654435769|0;let e=i^i>>>16;return e=Math.imul(e,569420461),e=e^e>>>15,e=Math.imul(e,1935289751),(e^e>>>15)>>>0}var Pa=new Map;function _m(i){let e=Pa.get(i);return e===void 0&&(e=vm(i),Pa.size>5e3&&Pa.clear(),Pa.set(i,e)),e}function Ss(i,e,t=0,n=0){let s=dc(i>>>0^_m(e));return s=dc(s^Math.imul((t|0)+1663821227,2246822507)),s=dc(s^Math.imul((n|0)+461845907,3266489909)),s/4294967296}function Dn(i,e,t=0,n=0){let s=Math.max(1e-12,Ss(i,e,t,2*n)),r=Ss(i,e,t,2*n+1);return Math.sqrt(-2*Math.log(s))*Math.cos(2*Math.PI*r)}var sd=[{id:"global_recession",title:"Global recession",cat:"global",prob:.012,dur:[4,8],mag:[.6,1.4],shape:"hump",effects:{worldDemand:-.06,commodityDemand:-.1,commodityPrice:-.18,confB:-.04,confC:-.015,worldRate:-1.5},headline:["World economy slides into recession","Global downturn deepens as trade volumes slump"],body:"Demand from Australia's trading partners is falling. Exports weaken and businesses delay investment.",teach:"Exports are part of aggregate demand. Weaker world demand shifts AD to the left."},{id:"us_slowdown",title:"United States slowdown",cat:"global",prob:.02,dur:[3,6],mag:[.5,1.2],shape:"hump",effects:{worldDemand:-.025,confB:-.015,worldRate:-.75},headline:["US growth stalls; markets brace for weaker trade"],body:"A slowdown in the world's largest economy weighs on global demand and markets."},{id:"china_stimulus",title:"Chinese infrastructure stimulus",cat:"commodity",prob:.018,dur:[4,10],mag:[.6,1.3],shape:"hump",effects:{commodityDemand:.09,commodityPrice:.2,worldDemand:.01},headline:["Beijing unveils major building programme; iron ore surges"],body:"Chinese demand for steel inputs lifts iron ore and coal prices.",teach:"Higher commodity prices improve Australia's terms of trade, lifting national income and often the Australian dollar."},{id:"china_property_slump",title:"Chinese property slump",cat:"commodity",prob:.016,dur:[6,12],mag:[.6,1.3],shape:"persistent",effects:{commodityDemand:-.1,commodityPrice:-.22,confB:-.01},headline:["Chinese property developers falter; steel demand sinks"],body:"Construction in China slows sharply, cutting demand for Australian iron ore."},{id:"commodity_supercycle",title:"Commodity supercycle",cat:"commodity",prob:.006,dur:[12,24],mag:[.7,1.4],shape:"hump",effects:{commodityDemand:.12,commodityPrice:.45,confB:.02},headline:["Resources boom: commodity prices hit decade highs"],body:"A sustained boom in commodity prices brings a surge of national income and mining investment."},{id:"commodity_collapse",title:"Commodity price collapse",cat:"commodity",prob:.01,dur:[4,10],mag:[.7,1.3],shape:"persistent",effects:{commodityDemand:-.12,commodityPrice:-.35,confB:-.02},headline:["Iron ore price collapses as Chinese demand falters"],body:"Lower Chinese demand reduces Australian commodity exports and mining incomes."},{id:"trade_war",title:"Trade war",cat:"global",prob:.01,dur:[6,14],mag:[.6,1.3],shape:"pulse",effects:{worldDemand:-.03,commodityDemand:-.04,confB:-.03,cost:.4,sectors:{AGR:-.06,MAN:-.03}},headline:["Tariff war escalates between major powers","Trade barriers rise; exporters scramble"],body:"New tariffs disrupt trade flows and raise costs."},{id:"export_bans",title:"Targeted export restrictions on Australian goods",cat:"global",prob:.008,dur:[6,12],mag:[.6,1.2],shape:"pulse",effects:{worldDemand:-.02,sectors:{AGR:-.1,MAN:-.02,EDU:-.04},regions:{WA:-.003,SA:-.004}},headline:["Major partner restricts wine, barley and coal imports from Australia"],body:"Diplomatic tensions lead to targeted trade restrictions."},{id:"asia_boom",title:"Asian growth surge",cat:"global",prob:.015,dur:[6,12],mag:[.5,1.2],shape:"hump",effects:{worldDemand:.03,commodityDemand:.04,servicesX:.05,confB:.01},headline:["India and Southeast Asia power ahead"],body:"Strong growth in the region lifts demand for Australian exports, education and tourism."},{id:"india_trade_deal",title:"Comprehensive trade agreement with India",cat:"global",prob:.006,dur:[8,20],mag:[.6,1.2],shape:"persistent",effects:{worldDemand:.012,servicesX:.03,prod:.001},headline:["Australia\u2013India trade deal enters force"],body:"Tariff cuts expand market access for Australian exporters."},{id:"global_financial_crisis",title:"Global financial crisis",cat:"financial",prob:.004,dur:[6,10],mag:[.7,1.3],shape:"hump",effects:{worldDemand:-.07,commodityDemand:-.1,commodityPrice:-.25,confB:-.08,confC:-.03,spread:1.6,worldRate:-2.5,housing:-.05},headline:["Global credit markets freeze","Banks abroad fail; wholesale funding dries up"],body:"A global banking crisis raises funding costs for Australian banks and crushes confidence."},{id:"eurozone_crisis",title:"European sovereign debt crisis",cat:"financial",prob:.008,dur:[4,8],mag:[.5,1.2],shape:"hump",effects:{worldDemand:-.015,confB:-.02,spread:.5},headline:["European bond markets in turmoil"],body:"Contagion fears ripple through global funding markets."},{id:"emerging_crisis",title:"Emerging-market currency crisis",cat:"financial",prob:.01,dur:[3,6],mag:[.5,1.2],shape:"hump",effects:{worldDemand:-.012,commodityPrice:-.06,spread:.3},headline:["Capital flees emerging markets"],body:"Currency crises in emerging economies hit regional demand."},{id:"world_rates_up",title:"Global interest rates surge",cat:"financial",prob:.012,dur:[6,12],mag:[.6,1.3],shape:"persistent",effects:{worldRate:1.75,confB:-.01},headline:["Global bond yields jump as major central banks tighten"],body:"Higher world interest rates put downward pressure on the Australian dollar."},{id:"world_inflation",title:"Global inflation surge",cat:"global",prob:.008,dur:[6,10],mag:[.6,1.3],shape:"hump",effects:{worldInfl:3.5,cost:.8},headline:["Inflation surges across advanced economies"],body:"Rising import prices push up Australian costs."},{id:"oil_shock",title:"Oil price shock",cat:"energy",prob:.014,dur:[3,8],mag:[.6,1.4],shape:"hump",effects:{energy:.45,confC:-.01,cost:.6},headline:["Oil prices spike after Middle East supply disruption"],body:"Fuel and transport costs rise for households and businesses.",teach:"Higher production costs shift short-run aggregate supply to the left (upwards)."},{id:"energy_crisis",title:"Global energy crisis",cat:"energy",prob:.006,dur:[4,10],mag:[.7,1.4],shape:"persistent",effects:{energy:.8,cost:1.4,confC:-.015,confB:-.01,prod:-.004},headline:["Energy crisis: gas and electricity prices soar"],body:"A global energy crisis raises production costs throughout the economy.",teach:"A cost-push shock raises prices and reduces output at the same time: stagflation."},{id:"shipping_disruption",title:"Shipping disruption",cat:"energy",prob:.014,dur:[2,6],mag:[.5,1.3],shape:"hump",effects:{cost:.9,worldDemand:-.005,sectors:{RET:-.02,WHO:-.03}},headline:["Shipping lanes disrupted; freight rates triple"],body:"Supply chains strain and import prices rise."},{id:"supply_chain_fragmentation",title:"Supply-chain fragmentation",cat:"global",prob:.006,dur:[12,24],mag:[.6,1.2],shape:"persistent",effects:{cost:.3,prod:-.003,sectors:{MAN:.02}},headline:["Firms reshore production as global supply chains splinter"],body:"Less efficient but more resilient supply chains raise costs."},{id:"lng_boom",title:"LNG export boom",cat:"energy",prob:.01,dur:[6,14],mag:[.6,1.2],shape:"hump",effects:{commodityPrice:.1,commodityDemand:.03,regions:{QLD:.004,WA:.006,NT:.008}},headline:["LNG prices soar on Asian demand"],body:"Gas exporters enjoy windfall revenues."},{id:"lithium_boom",title:"Lithium and critical minerals boom",cat:"commodity",prob:.01,dur:[6,12],mag:[.6,1.3],shape:"hump",effects:{commodityPrice:.06,commodityDemand:.03,confB:.01,regions:{WA:.008}},headline:["Battery-metal rush lifts Western Australia"],body:"Global electrification lifts demand for lithium, nickel and rare earths."},{id:"gold_rally",title:"Gold price rally",cat:"commodity",prob:.012,dur:[3,8],mag:[.6,1.2],shape:"hump",effects:{commodityPrice:.04},headline:["Gold hits record as investors seek safety"],body:""},{id:"iron_ore_supply",title:"Rival iron ore supply comes online",cat:"commodity",prob:.008,dur:[8,16],mag:[.6,1.2],shape:"persistent",effects:{commodityPrice:-.14,regions:{WA:-.006}},headline:["New African iron ore mine pressures prices"],body:"Additional global supply lowers iron ore prices."},{id:"drought",title:"Severe drought",cat:"climate",prob:.02,dur:[4,10],mag:[.6,1.4],shape:"hump",effects:{cost:.35,worldDemand:-.004,sectors:{AGR:-.22},regions:{NSW:-.002,QLD:-.002,SA:-.003}},headline:["Drought grips the eastern states; farm output plunges"],body:"Crop and livestock output fall; food prices rise."},{id:"floods",title:"Severe flooding",cat:"climate",prob:.022,dur:[1,3],mag:[.6,1.4],shape:"temporary",effects:{cost:.4,confC:-.004,sectors:{AGR:-.06,MIN:-.03,CON:.02},regions:{QLD:-.012,NSW:-.004}},headline:["Floods devastate Queensland and northern NSW"],body:"Flooding disrupts mines, farms and transport. Rebuilding follows."},{id:"bushfires",title:"Catastrophic bushfire season",cat:"climate",prob:.02,dur:[1,3],mag:[.6,1.4],shape:"temporary",effects:{confC:-.006,servicesX:-.04,sectors:{ACC:-.06,AGR:-.04},regions:{NSW:-.006,VIC:-.005}},headline:["Bushfires burn through the summer"],body:"Tourism and regional economies are hit; insurance costs climb."},{id:"cyclone",title:"Major cyclone",cat:"climate",prob:.015,dur:[1,2],mag:[.6,1.4],shape:"temporary",effects:{cost:.15,sectors:{MIN:-.03,ACC:-.03},regions:{QLD:-.008,WA:-.004}},headline:["Cyclone crosses the northern coast"],body:""},{id:"heatwave_grid",title:"Heatwave strains electricity grid",cat:"climate",prob:.015,dur:[1,2],mag:[.5,1.2],shape:"temporary",effects:{energy:.12,cost:.2},headline:["Blackouts as heatwave tests the grid"],body:""},{id:"insurance_retreat",title:"Insurers retreat from climate-exposed regions",cat:"climate",prob:.006,dur:[8,16],mag:[.6,1.2],shape:"persistent",effects:{housing:-.02,confC:-.003,regions:{QLD:-.003}},headline:["Home insurance becomes unaffordable in flood zones"],body:""},{id:"confidence_collapse",title:"Consumer confidence collapse",cat:"domestic",prob:.012,dur:[3,6],mag:[.6,1.4],shape:"hump",effects:{confC:-.03,confB:-.03},headline:["Consumer sentiment plunges to record low"],body:"Households turn cautious and cut spending.",teach:"Falling confidence reduces consumption and investment: aggregate demand shifts left."},{id:"business_optimism",title:"Wave of business optimism",cat:"domestic",prob:.012,dur:[3,6],mag:[.6,1.4],shape:"hump",effects:{confB:.04,confC:.01},headline:["Business confidence soars; capex plans upgraded"],body:""},{id:"wealth_boom",title:"Share market boom",cat:"domestic",prob:.012,dur:[3,8],mag:[.6,1.2],shape:"hump",effects:{confC:.012,confB:.015},headline:["ASX 200 breaks records"],body:""},{id:"share_crash",title:"Share market crash",cat:"financial",prob:.012,dur:[2,5],mag:[.6,1.4],shape:"temporary",effects:{confC:-.018,confB:-.03,spread:.3},headline:["ASX plunges in worst week in a decade"],body:""},{id:"student_exodus",title:"International student exodus",cat:"demographic",prob:.008,dur:[6,12],mag:[.6,1.3],shape:"persistent",effects:{servicesX:-.18,housing:-.02,migration:-.25,sectors:{EDU:-.1,ACC:-.03,RET:-.01},regions:{VIC:-.004,NSW:-.003}},headline:["International student numbers fall sharply"],body:"Universities, rental markets, retail and hospitality lose demand."},{id:"tourism_surge",title:"Tourism surge",cat:"domestic",prob:.012,dur:[4,8],mag:[.6,1.2],shape:"hump",effects:{servicesX:.08,sectors:{ACC:.04,ART:.03},regions:{QLD:.003,TAS:.004,NT:.003}},headline:["International visitors return in record numbers"],body:""},{id:"pandemic",title:"Pandemic",cat:"domestic",prob:.003,dur:[4,8],mag:[.7,1.3],shape:"hump",effects:{confC:-.07,confB:-.08,servicesX:-.5,cost:.6,prod:-.004,migration:-.9,sectors:{ACC:-.35,ART:-.3,TRN:-.1,EDU:-.08,HEA:.04}},headline:["Pandemic declared; borders close"],body:"Lockdowns and border closures disrupt both demand and supply."},{id:"construction_insolvency",title:"Wave of builder insolvencies",cat:"domestic",prob:.01,dur:[3,6],mag:[.6,1.3],shape:"hump",effects:{housing:-.01,confB:-.01,cost:.15,sectors:{CON:-.05}},headline:["Major home builders collapse as costs bite"],body:""},{id:"skills_shortage",title:"Acute skills shortage",cat:"domestic",prob:.012,dur:[4,10],mag:[.6,1.2],shape:"hump",effects:{cost:.4,prod:-.001},headline:["Employers report worst skills shortage in decades"],body:"Businesses struggle to fill vacancies, pushing up wages and costs."},{id:"strikes",title:"Wave of industrial action",cat:"political",prob:.01,dur:[1,3],mag:[.5,1.2],shape:"temporary",effects:{cost:.3,confB:-.01,sectors:{TRN:-.03,CON:-.02}},headline:["Unions walk off the job across ports and construction"],body:""},{id:"political_scandal",title:"Political scandal",cat:"political",prob:.02,dur:[1,4],mag:[.5,1.5],shape:"temporary",effects:{confB:-.004,approval:-6},headline:["Ministerial scandal rocks the government"],body:"The scandal damages public trust in the government."},{id:"productivity_slowdown",title:"Productivity slowdown",cat:"technology",prob:.008,dur:[8,20],mag:[.6,1.2],shape:"persistent",effects:{prod:-.008},headline:["Productivity Commission warns of stagnating productivity"],body:"Output per hour has stopped growing."},{id:"infrastructure_bottleneck",title:"Infrastructure bottlenecks",cat:"domestic",prob:.01,dur:[4,10],mag:[.6,1.2],shape:"hump",effects:{cost:.25,prod:-.002},headline:["Congested ports and roads choke growth"],body:""},{id:"housing_frenzy",title:"Housing market frenzy",cat:"domestic",prob:.012,dur:[4,8],mag:[.6,1.3],shape:"hump",effects:{housing:.05},headline:["Auction clearance rates hit records"],body:"Buyers rush into the property market expecting further gains."},{id:"housing_sentiment_turn",title:"Housing sentiment turns",cat:"domestic",prob:.012,dur:[3,8],mag:[.6,1.3],shape:"hump",effects:{housing:-.05,confC:-.005},headline:["Auction clearance rates slump"],body:""},{id:"migration_surge",title:"Migration surge",cat:"demographic",prob:.01,dur:[4,8],mag:[.6,1.2],shape:"hump",effects:{migration:.35,housing:.02},headline:["Arrivals surge as border processing clears"],body:""},{id:"baby_boom",title:"Birth rate rebound",cat:"demographic",prob:.004,dur:[12,24],mag:[.6,1.2],shape:"persistent",effects:{fertility:.12},headline:["Births rise for a third straight year"],body:""},{id:"ai_revolution",title:"Artificial intelligence revolution",cat:"technology",prob:.006,dur:[12,28],mag:[.6,1.4],shape:"persistent",effects:{prod:.025,confB:.02,structuralU:.4,sectors:{PRO:.04,FIN:.03,ADM:-.04,INF:.05}},headline:["AI systems transform office work"],body:"Productivity rises in services, while some routine jobs disappear.",teach:"A productivity gain shifts LRAS (and SRAS) to the right. Some workers may need retraining: structural unemployment."},{id:"automation_breakthrough",title:"Automation breakthrough",cat:"technology",prob:.008,dur:[8,16],mag:[.6,1.3],shape:"persistent",effects:{prod:.012,structuralU:.3,sectors:{MAN:.03,TRN:.02,WHO:.01}},headline:["Robotics adoption accelerates in factories and warehouses"],body:""},{id:"renewable_breakthrough",title:"Renewable energy breakthrough",cat:"technology",prob:.008,dur:[8,16],mag:[.6,1.3],shape:"persistent",effects:{energy:-.2,prod:.004,sectors:{EGW:.03},regions:{SA:.004,TAS:.003}},headline:["Battery storage costs plunge; cheap renewables flood the grid"],body:""},{id:"manufacturing_renaissance",title:"Manufacturing renaissance",cat:"technology",prob:.005,dur:[12,24],mag:[.6,1.2],shape:"persistent",effects:{prod:.003,confB:.015,sectors:{MAN:.1},regions:{SA:.004,VIC:.003}},headline:["Advanced manufacturing returns to Australian shores"],body:""},{id:"cyber_attack",title:"Major cyber attack",cat:"technology",prob:.012,dur:[1,2],mag:[.5,1.2],shape:"temporary",effects:{confC:-.005,confB:-.008,sectors:{FIN:-.02,INF:-.03}},headline:["Cyber attack takes down payment systems"],body:""}],Ba=Object.fromEntries(sd.map(i=>[i.id,i])),bm=[{id:"recession",title:"Technical recession",test:(i,e)=>e.length>=2&&i.ind.gdpQ<0&&e[e.length-1].gdpQ<0,headline:"Australia enters recession: two consecutive quarters of falling real GDP",teach:"A recession is usually identified by falling real GDP and rising unemployment."},{id:"inflation_breakout",title:"Inflation breaks out of target band",test:i=>i.ind.cpi>3.5,headline:"Inflation surges above the RBA target band"},{id:"unanchored",title:"Inflation expectations become unanchored",test:i=>i.piE>4.25,headline:"Surveys show households now expect high inflation to persist",teach:"When expectations rise, the SRAS curve keeps shifting up even without new shocks."},{id:"deflation",title:"Deflation",test:i=>i.ind.cpi<0,headline:"Prices are now falling: Australia records deflation",teach:"Deflation means the price level is falling. Disinflation only means inflation is lower but still positive."},{id:"housing_bust",title:"Housing market bust",test:i=>i.housing&&i.ind.dwellingPriceYoY<-8,headline:"Dwelling prices in steepest fall on record"},{id:"housing_bubble",title:"Housing bubble warning",test:i=>i.housing&&i.ind.dwellingOvervaluation>25,headline:"RBA warns dwelling prices are well above fundamentals"},{id:"banking_crisis",title:"Banking crisis",test:i=>i.finance&&i.ind.fsi>70,headline:"Bank losses mount; credit markets seize up",teach:"This crisis emerged from accumulated debt and falling asset prices, not from a random event."},{id:"credit_crunch",title:"Credit crunch",test:i=>i.finance&&i.ind.capitalRatio<i.minCapital,headline:"Banks breach capital buffers and ration credit"},{id:"sovereign_stress",title:"Sovereign debt stress",test:i=>i.ind.debtGDP>90&&i.ind.bondYield>7,headline:"Bond investors demand higher yields on Commonwealth debt"},{id:"mortgage_stress",title:"Widespread mortgage stress",test:i=>i.housing&&i.ind.mortgageStress>30,headline:"One in three mortgage holders now in financial stress"}];function Mm(i,e,t){if(t>0)return i==="persistent"?Math.pow(.96,t):0;switch(i){case"temporary":return e<.25?.4+2.4*e:Math.max(0,1-(e-.25)/.85);case"persistent":return Math.min(1,.35+e*2);case"pulse":return 1;case"hump":default:return Math.max(.15,Math.sin(Math.PI*Math.min(1,.12+e*.88)))}}var wm=["worldDemand","commodityDemand","commodityPrice","energy","servicesX","confC","confB","housing","migration","fertility"],Sm=class{constructor(i){this.cfg={eventFrequency:1,noise:0,randomEvents:!1,scripted:[],confShock:0,confHalfLife:8,disabledEvents:[],...i},this.cache=[],this.instances=null}_schedule(i){this.instances||(this.instances=[]);let{seed:e,randomEvents:t,eventFrequency:n,disabledEvents:s}=this.cfg,r=this._scheduledTo??-1;for(let o=r+1;o<=i;o++)if(t&&o>=1){for(let l of sd)if(!(s.includes(l.id)||l.cat==="scripted-only")&&Ss(e,"evt:"+l.id,o)<l.prob*n){if(this.instances.some(h=>h.id===l.id&&o<h.start+h.dur+2))continue;let a=Math.round(l.dur[0]+Ss(e,"dur:"+l.id,o)*(l.dur[1]-l.dur[0])),c=l.mag[0]+Ss(e,"mag:"+l.id,o)*(l.mag[1]-l.mag[0]);this.instances.push({id:l.id,start:o,dur:Math.max(1,a),mag:c,scripted:!1})}}this._scheduledTo=Math.max(r,i)}allInstances(i){return this._schedule(i),[...(this.cfg.scripted||[]).map(e=>{let t=Ba[e.id];return{id:e.id,start:e.t,dur:e.dur??(t?Math.round((t.dur[0]+t.dur[1])/2):4),mag:e.mag??1,scripted:!0,custom:e.custom,w0:e.w0}}),...this.instances]}get(i){if(i<0&&(i=0),this.cache[i])return this.cache[i];for(let e=this.cache.length;e<=i;e++)this.cache[e]=this._compute(e,this.cache[e-1]);return this.cache[i]}expected(i,e){let t=this.get(Math.max(0,e));return this._compute(i,t,{knownUpTo:e})}_compute(i,e,t={}){let{seed:n,noise:s}=this.cfg,r=t.knownUpTo??1/0,o=e?{...e.ar}:{w:0,c:0,cp:0,en:0,cc:0,cb:0,inf:0,r:0},l=s>0&&i<=r,a=(u,d)=>l?Dn(n,u,i)*d*s:0;if(i>r)for(let u of Object.keys(o))o[u]*=.9;else o.w=.85*o.w+a("ar:w",.005),o.c=.88*o.c+a("ar:c",.012),o.cp=.9*o.cp+a("ar:cp",.03),o.en=.85*o.en+a("ar:en",.018),o.cc=.7*o.cc+a("ar:cc",.003),o.cb=.7*o.cb+a("ar:cb",.008),o.inf=.8*o.inf+a("ar:inf",.25),o.r=.9*o.r+a("ar:r",.12);let c={t:i,ar:o,worldDemand:1+o.w,commodityDemand:1+o.c,commodityPrice:Math.exp(o.cp),energy:Math.exp(o.en),servicesX:1,confC:1+o.cc,confB:1+o.cb,housing:1,migration:1,fertility:1,worldInfl:2.5+o.inf,worldRate:3.25+o.r,cost:0,prod:0,prodLevel:0,spread:0,structuralU:0,approval:0,demandNoise:l?Dn(n,"noise:d",i)*.0025*s:0,costNoise:l?Dn(n,"noise:s",i)*.25*s:0,sectors:{},regions:{},active:[]};if(this.cfg.confShock){let u=Math.pow(.5,i/Math.max(1,this.cfg.confHalfLife));c.confC+=this.cfg.confShock*.45*u,c.confB+=this.cfg.confShock*1.6*u}let h=this.allInstances(Math.min(i,r));for(let u of h){if(u.start>i||u.start>r)continue;let d=u.custom||Ba[u.id];if(!d)continue;let f=i-u.start,p=f-u.dur+1,y=Math.min(1,f/Math.max(1,u.dur)),g=Mm(d.shape,y,p>0?p:0);if(d.effects.prod&&(c.prodLevel+=d.effects.prod*u.mag*Math.min(1,(f+1)/u.dur)),g<=1e-4)continue;let m=u.mag*g*(f===0&&u.w0!==void 0?u.w0:1);p<=0&&c.active.push({id:u.id,title:d.title,start:u.start,dur:u.dur,mag:u.mag,scripted:u.scripted,started:f===0});let v=d.effects;for(let b of wm)v[b]&&(c[b]*=1+v[b]*m);if(v.cost&&(c.cost+=v.cost*m*(d.shape==="persistent"&&p>0?0:1)),v.spread&&(c.spread+=v.spread*m),v.supplyLoss&&(c.supplyLoss=(c.supplyLoss||0)+v.supplyLoss*m),v.worldRate&&(c.worldRate+=v.worldRate*m),v.worldInfl&&(c.worldInfl+=v.worldInfl*m),v.structuralU&&(c.structuralU+=v.structuralU*u.mag/u.dur*(p<=0?1:0)),v.approval&&f===0&&(c.approval+=v.approval*u.mag),v.sectors)for(let[b,_]of Object.entries(v.sectors))c.sectors[b]=(c.sectors[b]||0)+_*m;if(v.regions)for(let[b,_]of Object.entries(v.regions))c.regions[b]=(c.regions[b]||0)+_*m}return c}inject(i){this.cfg.scripted=[...this.cfg.scripted||[],i];let e=Math.max(0,i.t|0);return this.cache.length>e&&(this.cache.length=e),i}startingAt(i){return this.get(i).active.filter(e=>e.started)}},Qn=(i,e,t,n=4)=>{let s=e[e.length-n];return s&&s[t]?(i/s[t]-1)*100:null},_s=(i,e,t)=>{let n=i;for(let s=1;s<=3;s++)n+=e[e.length-s]?.[t]??i;return n};function Em(i,e,t,n){let s=t.p,r=t.cal,o=i.d||{},l=i.P/100,a={};a.t=i.t,a.P=i.P,a.Yreal=i.Y,a.Ystar=i.Ystar,a.nomGDP=i.nomGDP,a.realGDP=i.Y*4,a.potentialGDP=i.Ystar*4,a.nominalGDP=_s(i.nomGDP,e,"nomGDP"),a.gdpGrowth=Qn(i.Y,e,"Yreal")??0;let c=e[e.length-1]?.Yreal??i.Y;a.gdpQ=(i.Y/c-1)*100,a.gdpQAnn=(Math.pow(i.Y/c,4)-1)*100,a.potentialGrowth=Qn(i.Ystar,e,"Ystar")??(Math.pow(1+r.gTrend,4)-1)*100,a.outputGap=i.gap,a.consumption=i.C*4,a.investment=i.I*4,a.businessInvestment=i.Ibus*4,a.dwellingInvestment=i.Idw*4,a.government=i.G*4,a.publicInvestment=i.Gi*4,a.governmentConsumption=(i.G-i.Gi)*4,a.exports=i.X*4,a.imports=i.M*4,a.netExports=(i.X-i.M)*4,a.inventories=0,a.cShare=i.C/i.Y*100,a.iShare=i.I/i.Y*100,a.gShare=i.G/i.Y*100,a.xShare=i.X/i.Y*100,a.mShare=i.M/i.Y*100,a.accountingResidual=i.Y-(i.C+i.I+i.G+i.X-i.M),a.pop=i.pop,a.gdpPerCapita=a.nominalGDP*1e9/(i.pop*1e6),a.realGdpPerCapita=a.realGDP*1e9/(i.pop*1e6),a.gni=i.gni*4,a.gdi=(i.Y+i.TT)*4,a.tradingGain=i.TT*4,a.nationalSaving=(i.nomGDP+i.netPrimaryIncome-l*i.C-l*(i.G-i.Gi))/i.nomGDP*100,a.priceLevel=i.P,a.cpi=Qn(i.P,e,"P")??i.piQ,a.cpiQAnn=i.piQ;let h=e[e.length-4]?.Pm;a.Pm=i.Pm,a.importPrices=h?(i.Pm/h-1)*100:0,a.underlying=.7*a.cpi+.3*i.piE,a.inflationExpectations=i.piE,a.energyPrice=i.energy*100,a.energyInflation=e[e.length-4]?.energyPrice?(a.energyPrice/e[e.length-4].energyPrice-1)*100+a.cpi:a.cpi,a.deflator=i.nomGDP/i.Y*100,a.termsOfTrade=i.tot*100,a.costPush=i.ctxCost??0,a.unemployment=i.u,a.naturalRate=i.uStar,a.frictional=Math.min(s.frictional,i.uStar),a.structural=Math.max(0,i.uStar-s.frictional),a.cyclical=i.u-i.uStar,a.labourForce=i.LF,a.employment=i.emp,a.participation=i.LF/(i.pop*(1-(i.cohorts?.[0]??.18*i.pop)/i.pop))*100,a.empPop=i.emp/(i.pop-(i.cohorts?.[0]??.18*i.pop))*100,a.underemployment=6.2+.7*(i.u-i.uStar),a.youthUnemployment=2.1*i.u+.3,a.longTermUnemployment=Math.max(.3,.15*i.u+.5*Math.max(0,i.u-i.uStar)),a.vacancies=Math.max(.5,2.4*Math.exp(-(i.u-i.uStar)*.35)),a.skillShortage=Math.max(0,50+12*(i.uStar-i.u)),a.wageIndex=i.wageIndex*100,a.wageGrowth=Qn(i.wageIndex,e,"wageIdx")??a.cpi+1,a.wageIdx=i.wageIndex,a.realWageGrowth=a.wageGrowth-a.cpi,a.productivity=i.Y/i.emp,a.productivityGrowth=Qn(i.Y/i.emp,e,"productivity")??1,a.unitLabourCost=a.wageGrowth-a.productivityGrowth,a.humanCapital=i.HC*100,a.revenue=_s(i.revenue,e,"revQ"),a.revQ=i.revenue,a.fedSpending=_s(i.fedSpending,e,"spQ"),a.spQ=i.fedSpending,a.budgetBalance=_s(i.balance,e,"balQ"),a.balQ=i.balance,a.budgetGDP=a.budgetBalance/a.nominalGDP*100,a.primaryBalanceGDP=_s(i.primaryBalance,e,"pbQ")/a.nominalGDP*100,a.pbQ=i.primaryBalance,a.debt=i.debt,a.debtGDP=i.debt/a.nominalGDP*100,a.netDebtGDP=a.debtGDP*.62,a.interestCost=i.interest*4,a.interestRevenue=i.interest/Math.max(1,i.revenue)*100,a.bondYield=i.bond10;let u=(Qn(i.nomGDP,e,"nomGDP")??5)/100;a.debtStabilisingPB=a.debtGDP*(i.avgDebtRate/100-u)/(1+u),a.fiscalGap=a.debtStabilisingPB-a.primaryBalanceGDP,a.revenueGDP=a.revenue/a.nominalGDP*100,a.spendingGDP=a.fedSpending/a.nominalGDP*100,a.stateBalanceGDP=i.stateBalance*4/a.nominalGDP*100,a.taxIncome=i.taxBreakdown.income*4,a.taxCompany=i.taxBreakdown.company*4,a.taxOther=i.taxBreakdown.other*4,a.taxGST=i.taxBreakdown.gst*4,a.taxCarbon=i.taxBreakdown.carbon*4,a.taxTariff=i.taxBreakdown.tariffs*4,a.taxWealthLand=i.taxBreakdown.wealthLand*4,a.transfers=(o.TR??0)*l*4,a.unemploymentBenefits=(o.ub??0)*l*4,a.cash=i.cash,a.mortgageRate=i.mortgage,a.businessRate=i.businessRate,a.depositRate=i.depositRate,a.realCash=i.cash-i.piE,a.realMortgage=i.mortgage-i.piE,a.effectiveRealRate=i.rEffC,a.yieldCurve=i.bond10-i.cash;let d=i.finance||{};a.loans=d.loans??0,a.creditGrowth=d.creditGrowth??6,a.money=d.deposits??0,a.moneyGrowth=Qn(d.deposits??1,e,"money")??6,a.capitalRatio=d.capRatio??12.5,a.arrears=d.arrears??.9,a.fsi=t.profile.finance?d.fsi??0:0,a.riskAppetite=(d.risk??.5)*100,a.insolvencies=d.insolvency??100,a.businessDebt=d.Db??0,a.creditConditions=(n?.creditFactor??1)*100,a.aud=i.e,a.twi=60*i.e/s.e0,a.realExchangeRate=i.e/s.e0*(i.P/100)/(i.Pw/100)*100,a.tradeBalance=i.tradeBalance*4,a.tradeBalanceGDP=a.tradeBalance/a.nominalGDP*100,a.currentAccount=_s(i.currentAccount,e,"caQ"),a.caQ=i.currentAccount,a.currentAccountGDP=a.currentAccount/a.nominalGDP*100,a.niipGDP=i.niip/a.nominalGDP*100,a.commodityPrices=(n?.env?.commodityPrice??1)*100,a.worldGrowth=3.1+((n?.env?.worldDemand??1)-1)*100*.8,a.worldRate=n?.env?.worldRate??3.25,a.fdi=3+4*((n?.env?.confB??1)-1)*10+.3*(a.termsOfTrade-100)/10;let f=i.housing;if(t.profile.housing&&f&&(a.dwellingPrices=f.H,a.dwellingPriceYoY=f.H4?(f.H/f.H4[0]-1)*100:0,a.rents=f.R,a.rentInflation=Qn(f.R,e,"rents")??a.cpi,a.vacancyRate=f.vacancy,a.dwellingStock=f.S,a.completions=(f.completions??.045)*4*1e3,a.approvals=(f.approvals??.045)*4*1e3,a.priceToIncome=f.priceToIncome??7.8,a.rentToIncome=f.rentToIncome??28,a.householdDebtIncome=f.dti??185,a.debtServiceRatio=f.dsr??11.5,a.mortgageStress=f.mortgageStress??15,a.housingWealth=f.housingWealth??11e3,a.dwellingOvervaluation=(f.H/f.hFund-1)*100,a.popPerDwelling=i.pop/f.S,a.homeOwnership=Math.max(50,Math.min(75,66-.8*((f.priceToIncome??7.8)-7.8))),a.constructionCosts=f.Cc,a.homelessness=Math.max(20,122*Math.pow(Math.max(.3,3/Math.max(.3,f.vacancy)),.35)*(1+.02*(a.rentToIncome-28)))),i.cohorts){let p=i.cohorts;a.pop0_14=p[0],a.pop15_24=p[1],a.pop25_54=p[2],a.pop55_64=p[3],a.pop65=p[4],a.dependency=(p[0]+p[4])/(p[1]+p[2]+p[3])*100,a.ageingShare=p[4]/i.pop*100}return a.popGrowth=Qn(i.pop,e,"pop")??1.5,a.nom=(n?.nomQ??t.p.popGrowthQ*i.pop*.5)*4*1e3,a.realDisposableIncome=i.Yd*4,a.realYdGrowthQ=e.length?i.Yd/(e[e.length-1].ydQ??i.Yd)-1:r.gTrend,a.ydQ=i.Yd,a.ydPerCapita=i.Yd*4*1e9/(i.pop*1e6),a.livingStandards=a.realGdpPerCapita/99e3*100,a.emissions=i.emissions??430,a.privateCapital=Number.isFinite(i.K)&&r.K0?i.K/r.K0*100:100,a.publicCapital=Number.isFinite(i.Kg)&&r.Kg0?i.Kg/r.Kg0*100:100,a.emissionsIntensity=(i.intensity??1)*100,a.misery=i.u+Math.max(0,a.cpi),a.condition=Tm(a),a}function Tm(i){let e=i.gdpGrowth,t=i.cpi,n=i.outputGap;return t>4&&(e<1||n<-.8)?"STAGFLATION":e<0||i.gdpQ<0&&n<-2?"RECESSION":n>1.2&&t>3.2?"OVERHEATING":n<-1.5||e<1.3?"SLOWDOWN":t<1?"LOW INFLATION":n>.8?"BOOM":"STEADY GROWTH"}var Am=[["gdpGrowth","Real GDP growth","%","National accounts","foundations","Change in real GDP over the past year.","context"],["cpi","Inflation (CPI)","%","Prices","foundations","Change in the consumer price level over the past year.","target"],["unemployment","Unemployment rate","%","Labour market","foundations","Share of the labour force without a job and looking for work.","lower"],["cash","Cash rate target","%","Money & finance","foundations","The interest rate set by the RBA on overnight loans between banks.","context"],["realGDP","Real GDP","$bn/yr","National accounts","foundations","Output measured in constant 2026 prices.","higher"],["potentialGDP","Potential GDP (LRAS)","$bn/yr","National accounts","foundations","Output the economy can sustain without rising inflation.","higher"],["outputGap","Output gap","%","National accounts","foundations","How far real GDP is above (+) or below (\u2212) potential.","zero"],["priceLevel","Price level (index)","index","Prices","foundations","The general level of prices: 100 at the start of the scenario.","context"],["consumption","Household consumption (C)","$bn/yr","National accounts","foundations","","context"],["investment","Private investment (I)","$bn/yr","National accounts","foundations","","context"],["government","Government purchases (G)","$bn/yr","National accounts","foundations","Includes all levels of government. Excludes transfer payments.","context"],["exports","Exports (X)","$bn/yr","International","foundations","","context"],["imports","Imports (M)","$bn/yr","International","foundations","","context"],["netExports","Net exports (X \u2212 M)","$bn/yr","International","foundations","","context"],["mortgageRate","Variable mortgage rate","%","Money & finance","foundations","Set by commercial banks; follows the cash rate plus a margin.","context"],["budgetGDP","Federal budget balance","% GDP","Government","foundations","Surplus (+) or deficit (\u2212) over the past year.","context"],["debtGDP","Gross federal debt","% GDP","Government","foundations","","lower"],["cyclical","Cyclical unemployment","pp","Labour market","foundations","Unemployment caused by weak aggregate demand.","lower"],["naturalRate","Natural rate of unemployment","%","Labour market","foundations","Frictional plus structural unemployment.","lower"],["inflationExpectations","Inflation expectations","%","Prices","foundations","","target"],["aud","Australian dollar","US$","International","foundations","","context"],["realDisposableIncome","Real household disposable income","$bn/yr","Households","foundations","","higher"],["dwellingPrices","Dwelling price index","index","Housing","policymaker","","context"],["dwellingPriceYoY","Dwelling price growth","%","Housing","policymaker","","context"],["householdDebtIncome","Household debt to income","%","Housing","policymaker","","lower"],["gdpQ","Real GDP growth (quarter)","%","National accounts","policymaker","","context"],["gdpQAnn","Real GDP growth (quarter, annualised)","%","National accounts","policymaker","","context"],["cpiQAnn","Inflation (quarter, annualised)","%","Prices","policymaker","","target"],["underlying","Underlying (trimmed mean) inflation","%","Prices","policymaker","","target"],["wageGrowth","Wage growth","%","Labour market","policymaker","","context"],["realWageGrowth","Real wage growth","%","Labour market","policymaker","","higher"],["productivityGrowth","Labour productivity growth","%","Labour market","policymaker","","higher"],["participation","Participation rate","%","Labour market","policymaker","","higher"],["underemployment","Underemployment rate","%","Labour market","policymaker","","lower"],["youthUnemployment","Youth unemployment","%","Labour market","policymaker","","lower"],["revenueGDP","Federal revenue","% GDP","Government","policymaker","","context"],["spendingGDP","Federal spending","% GDP","Government","policymaker","","context"],["bondYield","10-year government bond yield","%","Money & finance","policymaker","","context"],["interestCost","Debt interest payments","$bn/yr","Government","policymaker","","lower"],["debtStabilisingPB","Debt-stabilising primary balance","% GDP","Government","policymaker","","context"],["termsOfTrade","Terms of trade","index","International","policymaker","","context"],["twi","Trade-weighted index","index","International","policymaker","","context"],["currentAccountGDP","Current account balance","% GDP","International","policymaker","","context"],["commodityPrices","Commodity prices (index)","index","International","policymaker","","context"],["rents","Rent index","index","Housing","policymaker","","context"],["rentInflation","Rent inflation","%","Housing","policymaker","","lower"],["vacancyRate","Rental vacancy rate","%","Housing","policymaker","","context"],["priceToIncome","Dwelling price-to-income ratio","x","Housing","policymaker","","lower"],["mortgageStress","Households in mortgage stress","%","Housing","policymaker","","lower"],["completions","Dwelling completions","k/yr","Housing","policymaker","","context"],["creditGrowth","Credit growth","%","Money & finance","policymaker","","context"],["fsi","Financial stress index","0\u2013100","Money & finance","policymaker","","lower"],["popGrowth","Population growth","%","Population","policymaker","","context"],["nom","Net overseas migration","k/yr","Population","policymaker","","context"],["realGdpPerCapita","Real GDP per capita","$","National accounts","policymaker","","higher"],["gdpPerCapita","Nominal GDP per capita","$","National accounts","policymaker","","higher"],["dependency","Dependency ratio","%","Population","policymaker","","context"],["nationalSaving","National saving","% GDP","National accounts","commonwealth","","context"],["gni","Gross national income","$bn/yr","National accounts","commonwealth","","higher"],["tradingGain","Trading gain from terms of trade","$bn/yr","National accounts","commonwealth","","context"],["deflator","GDP deflator","index","Prices","commonwealth","","context"],["importPrices","Import price inflation","%","Prices","commonwealth","","context"],["energyPrice","Energy price index","index","Prices","commonwealth","","context"],["vacancies","Job vacancy rate","%","Labour market","commonwealth","","context"],["longTermUnemployment","Long-term unemployment","%","Labour market","commonwealth","","lower"],["skillShortage","Skills shortage index","index","Labour market","commonwealth","","lower"],["humanCapital","Human capital index","index","Labour market","commonwealth","","higher"],["unitLabourCost","Unit labour cost growth","%","Labour market","commonwealth","","context"],["netDebtGDP","Net federal debt","% GDP","Government","commonwealth","","lower"],["fiscalGap","Fiscal gap","% GDP","Government","commonwealth","Primary balance improvement needed to stabilise debt.","lower"],["stateBalanceGDP","State budgets balance","% GDP","Government","commonwealth","","context"],["realCash","Real cash rate","%","Money & finance","commonwealth","","context"],["yieldCurve","Yield curve slope (10y \u2212 cash)","pp","Money & finance","commonwealth","","context"],["moneyGrowth","Broad money growth","%","Money & finance","commonwealth","","context"],["capitalRatio","Bank capital ratio","%","Money & finance","commonwealth","","higher"],["arrears","Loan arrears","%","Money & finance","commonwealth","","lower"],["riskAppetite","Bank risk appetite","index","Money & finance","commonwealth","","context"],["insolvencies","Business insolvencies (index)","index","Money & finance","commonwealth","","lower"],["niipGDP","Net international investment position","% GDP","International","commonwealth","","context"],["fdi","Foreign direct investment inflow","% GDP","International","commonwealth","","context"],["worldGrowth","World GDP growth","%","International","commonwealth","","context"],["dwellingOvervaluation","Dwelling prices vs fundamentals","%","Housing","commonwealth","","zero"],["homeOwnership","Home ownership rate","%","Housing","commonwealth","","higher"],["homelessness","Homelessness (thousand people)","k","Housing","commonwealth","","lower"],["debtServiceRatio","Household debt-service ratio","%","Housing","commonwealth","","lower"],["ageingShare","Population aged 65+","%","Population","commonwealth","","context"],["emissions","Greenhouse emissions","Mt/yr","Environment","commonwealth","","lower"],["livingStandards","Living standards index","index","Households","commonwealth","","higher"]].map(([i,e,t,n,s,r,o])=>({id:i,label:e,unit:t,cat:n,level:s,desc:r,polarity:o})),Kb=Object.fromEntries(Am.map(i=>[i.id,i])),Pu="commonwealth-save",Du=1,fc=[],Tc=(i,e)=>{for(let[t,n]of Object.entries(e||{}))n&&typeof n=="object"&&!Array.isArray(n)&&i[t]&&typeof i[t]=="object"?Tc(i[t],n):i[t]=structuredClone(n);return i},Sr=class br{static registerExtension(e){fc.find(t=>t.id===e.id)||fc.push(e)}constructor(e){this.scenario=structuredClone(e);let t=em[e.profile||"foundations"];this.profile={...t,...e.profileOverrides||{}},e.lags&&(this.profile.lags=e.lags),this.seed=(e.seed??20260101)>>>0,this.p=tm(this.profile,{lags:this.profile.lags,params:e.params}),this.policy=Tc(ju(),e.policy||{}),this.profile.autonomousRBA&&!(e.policy&&e.policy.rbaMode)&&(this.policy.rbaMode="auto"),this.profile.id!=="foundations"&&!(e.policy&&e.policy.taxMode)&&(this.policy.taxMode="brackets"),this.pending=null,this.cal=xm(this.p,this.policy,this.profile),this.exo=new Sm({seed:this.seed,randomEvents:e.randomEvents??this.profile.randomEvents,eventFrequency:e.eventFrequency??.4,noise:e.noise??this.profile.noise,scripted:e.scripted||[],confShock:0,confHalfLife:e.init?.confHalfLife??8,disabledEvents:e.disabledEvents||[]}),this.history=[],this.log=[],this.news=[],this.policyHistory=[],this.flags={},this.extensions=fc.filter(n=>!n.when||n.when(this.profile)),this._initState()}reformLevel(e,t){let n=this.governance(t),s=.03*t.competition+.022*t.deregulation-.006*Math.max(0,t.deregulation)*Math.max(0,-t.competition)*2;return t.publicOwnership>0&&(s+=.025*t.publicOwnership*(n-.95)*4),t.publicOwnership<0&&(s+=.02*-t.publicOwnership*(t.competition+.1)*1.5),s+=.01*t.labourReform,s+=.003*t.stampDutySwitch,s-=.0015*Math.max(0,(t.tariff||0)-2),s+=.004*(t.automationIncentive||0),t.spend.industry>ti.industry.base&&(s+=.04*(t.spend.industry-ti.industry.base)/.004*(n-.9)),{target:s}}governance(e){let t=e.spend.admin/ti.admin.base;return Math.max(.5,Math.min(1.2,.95+.25*Math.log(t)+(this.state?.institutions??0)))}infraEfficiency(e,t){let n=this.governance(t);return Math.max(.35,Math.min(1.15,.9+.5*(n-.95)-.15*Math.max(0,t.spend.infrastructure/ti.infrastructure.base-1.8)))}uStarTarget(e,t){let n=t.spend.vocational/ti.vocational.base-1,s=(this.scenario.init?.uStar??this.p.uStar0)-.6*Math.sign(n)*Math.log(1+Math.abs(n))*.5;return t.programmes.training>0&&(s-=.35*Math.log(1+t.programmes.training/.0037)),s-=.45*t.labourReform,s+=.025*(t.minimumWage||0),s+=.7*((t.ubRate??1)-1),s}lumpTaxes(e,t){let n=e.P/100,s=e.housing?e.housing.housingWealth??this.cal.HW0:this.cal.HW0*n,r=0;return r+=(t.landTax||0)/100*(s*.6+this.cal.HW0*.25*n)/4,r+=(t.wealthTax||0)/100*(s*1.6)*.3*.7/4,r+=(t.inheritanceTax||0)*s*1.6*.012/4*.6,r-=t.stampDutySwitch*.008*this.cal.Y0*0,r/n}mpcEffective(e,t,n){if(!this.profile.heterogeneity)return this.p.mpc;let s=n.trShare-.079,r=(n.mortgage-(this.cal.neutralCash+this.p.spreadMortgage))/100,o=e.housing?e.housing.dti/185:1;return this.p.mpc+1.2*s-.9*r*o+(e.hhMpcShift||0)}emissions(e,t,n){let s=t.pol,r=Math.max(.15,1-.0045*(s.carbonPrice||0)-.25*(s.energyReform||0)-.08*(s.spend.environment/ti.environment.base-1));return this._intensity=(e.intensity??1)+.03*(r-(e.intensity??1)),430*(n.Y/this.cal.Y0)*this._intensity}noiseDraw(e,t){return this.profile.noise?Dn(this.seed,e,t):0}priceLag(e){let t=this.history;return t[t.length-1-e]?.P??this.state.P}_baseState(){let e=this.p,t=this.cal,n=this.policy,s=t.Y0,r={t:-1,P:100,Pe:100,N:100,piE:e.piTarget,piQ:e.piTarget,Y:s,gap:0,C:e.shares.C*s,Ibus:t.ibus*s,Idw:t.idwShare*s,I:e.shares.I*s,G:Ts(n)*s,Gi:ka(n)*s,X:e.shares.X*s,M:e.shares.M*s,Yd:t.Yd0,TT:0,A:1,K:t.K0,Kg:t.Kg0,HC:1,hcPipe:Array(48).fill(0),LF:t.LF0,pop:t.pop0,cohorts:t.cohorts0,uStar:e.uStar0,uStarBase:e.uStar0,uStarHyst:0,techU:0,reformLevel:0,Ystar:s,u:e.uStar0,emp:t.LF0*(1-e.uStar0/100),cash:this.policy.cashRate,rEffC:this.policy.cashRate+e.spreadMortgage-e.piTarget,rEffI:this.policy.cashRate+e.spreadBusiness-e.piTarget,mortgage:this.policy.cashRate+e.spreadMortgage,businessRate:this.policy.cashRate+e.spreadBusiness,e:e.e0,Pw:100,Pm:1,Px:1,energy:1,qNorm:1,gShare:Ts(n),giShare:ka(n),gstRate:n.gst,carbonPrice:n.carbonPrice,minimumWage:n.minimumWage,excise:n.excise,wageIndex:1,credibility:1,nomGDP:s,debt:t.debt0,avgDebtRate:3.9,bond10:4.3,niip:t.niip0,fsi:15,intensity:1,gapErr:0};return r.housing=lm(t,t.pop0),r.housing.housingWealth=t.HW0,r.housing.dti=185,r.housing.dsr=11.5,r.finance=um(t),r.ind={cpi:e.piTarget,moneyGrowth:6,debtGDP:e.debt0*100},r}_initState(){let e=this.scenario,t=this.p,n=e.init||{},s=n.inflation??t.piTarget,r=n.unemployment??t.uStar0,o=n.uStar??t.uStar0,l=-(r-o)/t.okun,a=n.growth??l*0+(Math.pow(1+this.cal.gTrend,4)-1)*100,c=n.cost??0;n.cash!==void 0&&(this.policy.cashRate=n.cash),n.debtGDP!==void 0&&(this.cal.debt0=n.debtGDP/100*this.cal.Y0*4);let h=0,u=s-Cc(l,t)-c,d,f,p;for(let T=0;T<30;T++){d=this._baseState(),d.uStar=o,d.uStarBase=o,d.u=r,d.piE=u,d.piQ=u,d.P=100/(1+s/400),d.N=100/(1+s/400)*Math.pow(1+(n.anchorGap??0)/100,1),d.Pe=d.P,d.gap=l*.85,this.exo.cfg.confShock=h,this.exo.cache=[];let A=this.exo.get(0),P={...A,cost:A.cost+c};d.energy=A.energy,d.Pm=100/100*(this.p.energyImportShare*A.energy+1-this.p.energyImportShare)*(1+(this.policy.tariff||0)/100),d.ind.cpi=s,f=vr(this,d,this.policy,P),p=_r(f);let I=p.g-l,S=(p.P/d.P-1)*400-s;if(Math.abs(I)<1e-6&&Math.abs(S)<1e-6)break;h-=I/100/1.1,u-=S*.9}this.initCalib={d:h,x:u},this._prevBase=d;let y=this.cal.gTrend,g=((1+l/100)*Math.pow(1+y,4)/(1+a/100)-1)*100,m=f.Ystar;for(let T=8;T>=1;T--){let A=Math.max(0,Math.min(1,(4-T)/4+0)),P=T>=4?g+(T-4)*0:g+(l-g)*(4-T)/4,I=m/Math.pow(1+y,T),S=100/Math.pow(1+s/400,T),x=o-t.okun*P;this.history.push({t:-T,synthetic:!0,P:S,Yreal:I*(1+P/100),Ystar:I,gap:P,u:x,cash:this.policy.cashRate,cpi:s,gdpGrowth:a,nomGDP:I*(1+P/100)*S/100,unemployment:x})}let v=this.exo.get(0),b={...v,cost:v.cost+c};f=vr(this,d,this.policy,b),p=_r(f);let _=Iu(this,d,f,p);_.date=this.dateOf(0),_.ctx=f,this._finishState(d,f,_,!0),this.initialState=this.serializeState(_),this.initialPolicy=structuredClone(this.policy)}dateOf(e){let t=this.scenario.start||{year:2027,q:1},n=t.year*4+(t.q-1)+e;return{year:Math.floor(n/4),q:n%4+1}}dateLabel(e=this.state.t){let t=this.dateOf(e);return["March","June","September","December"][t.q-1]+" quarter "+t.year}_finishState(e,t,n,s=!1){n.date=this.dateOf(n.t),n.ind=Em(n,this.history,this,t),n.housingOn=this.profile.housing,n.financeOn=!!this.profile.finance;for(let r of this.extensions)r.finalize?.(this,e,t,n,s);if(s)for(let r of this.extensions)r.init?.(this,n);this.state=n,this.ctx=t,this.history.push({...n.ind,t:n.t}),this._detectEvents(n,t,s)}_detectEvents(e,t,n){let s=t.env;for(let l of s.active)if(l.started||n&&l.start<=0){let a=Ba[l.id];if(!a)continue;let c=a.headline[Math.floor((this.seed+e.t)%a.headline.length)];this.pushNews({t:e.t,kind:"event",id:l.id,title:a.title,headline:c,body:a.body,teach:a.teach,major:l.mag>1||["global_financial_crisis","pandemic","energy_crisis","global_recession"].includes(l.id)})}if(n)return;e.restructured&&this.pushNews({t:e.t,kind:"endogenous",id:"debt_restructuring",title:"Sovereign debt restructuring",headline:"Commonwealth cannot roll over its debt: bondholders accept a 45% haircut",teach:"When public debt grows faster than the economy for long enough, lenders demand ever-higher interest rates. Eventually the government cannot refinance, and creditors take losses. Credibility, and the exchange rate, suffer.",major:!0}),this.flags.endo=this.flags.endo||{};let r={...e,housing:this.profile.housing,finance:!!this.profile.finance,minCapital:10.5},o=this.history.slice(0,-1);for(let l of bm){let a=!1;try{a=l.test(r,o)}catch{a=!1}let c=this.flags.endo[l.id];a&&!c&&this.pushNews({t:e.t,kind:"endogenous",id:l.id,title:l.title,headline:l.headline,teach:l.teach,major:["banking_crisis","sovereign_stress","recession","housing_bust"].includes(l.id)}),this.flags.endo[l.id]=a}}injectEvent(e){let t=e.t??this.state.t+1;if(t<=this.state.t)throw new Error("injectEvent: quarter "+t+" has already been simulated");let n=structuredClone({...e,t});return this.scenario.scripted=[...this.scenario.scripted||[],n],this.exo.inject(n),n}setFeedback(e){this.feedback=e?{X:0,Idw:0,C:0,supplyLoss:0,...e}:null}pushNews(e){this.news.push(e),this.log.push({t:e.t,type:"news",text:e.headline,id:e.id})}stage(e,t){this.pending=Tc(structuredClone(this.pending||this.policy),e),this.pendingNote=t||this.pendingNote}unstage(){this.pending=null,this.pendingNote=null}get effectivePolicy(){return this.pending||this.policy}preview(e){let t=this.state,n=t.t+1,s=this.profile.id==="foundations"?this.exo.get(n):this.exo.expected(n,t.t),r=vr(this,t,this.policy,s),o=vr(this,t,e||this.effectivePolicy,s),l=_r(r),a=_r(o);return{cBase:r,cNew:o,sBase:l,sNew:a}}previewComponents(e=this.preview()){return{before:Ua(e.cBase,e.sBase.Y,e.sBase.P),after:Ua(e.cNew,e.sNew.Y,e.sNew.P)}}step(){let e=this.state;this.pending&&(this.recordPolicyChange(this.policy,this.pending,this.pendingNote),this.policy=this.pending,this.pending=null,this.pendingNote=null);let t=e.t+1,n=this.exo.get(t),s=vr(this,e,this.policy,n),r=_r(s),o=Iu(this,e,s,r);return o.intensity=this._intensity??e.intensity,s.rbaAuto&&Math.abs(s.cash-e.cash)>1e-9&&this.log.push({t,type:"rba",text:`RBA ${s.cash>e.cash?"raises":"lowers"} the cash rate to ${s.cash.toFixed(2)}%`}),this._finishState(e,s,o),o}run(e,t){for(let n=0;n<e;n++)this.step(),t?.(this);return this.state}recordPolicyChange(e,t,n){let s=rd(e,t);if(!s.length)return;let r={t:this.state.t+1,date:this.dateLabel(this.state.t+1),changes:s,note:n||null};this.policyHistory.push(r),this.log.push({t:r.t,type:"policy",text:s.map(o=>o.label).join("; "),note:n})}serializeState(e=this.state){let{ctx:t,d:n,...s}=e;return structuredClone(s)}serialize(){return{format:Pu,version:Du,savedAt:new Date().toISOString(),scenario:this.scenario,seed:this.seed,policy:this.policy,pending:this.pending,pendingNote:this.pendingNote||null,state:this.serializeState(),history:this.history,log:this.log,news:this.news,policyHistory:this.policyHistory,flags:this.flags,paramsOverride:this.scenario.params||{},...this.feedback?{feedback:this.feedback}:{}}}static deserialize(e){if(!e||e.format!==Pu)throw new Error("Not a COMMONWEALTH save file.");if(e.version>Du)throw new Error("This save was made by a newer version of the game.");let t=new br(e.scenario);return t.policy=e.policy,t.pending=e.pending||null,t.pendingNote=e.pendingNote||null,t.history=e.history,t.log=e.log||[],t.news=e.news||[],t.policyHistory=e.policyHistory||[],t.flags=e.flags||{},t.state=e.state,e.feedback&&(t.feedback=e.feedback),t.ctx=null,t.exo.get(t.state.t+1),t}clone(){return br.deserialize(structuredClone(this.serialize()))}reset(){let e=new br(this.scenario);Object.assign(this,e)}forecast(e=8,t=0,n=["gdpGrowth","cpi","unemployment","cash"]){let s=this._forecastPath(e,null),r=[];for(let l=0;l<t;l++)r.push(this._forecastPath(e,1e3+l));let o={};for(let l of n)o[l]=s.map((a,c)=>{let h=r.map(d=>d[c][l]).sort((d,f)=>d-f);if(!h.length)return null;let u=d=>h[Math.min(h.length-1,Math.max(0,Math.floor(d*(h.length-1))))];return{lo:u(.1),mid:u(.5),hi:u(.9)}});return{central:s,bands:o}}_forecastPath(e,t){let n=structuredClone(this.serialize()),s=br.deserialize(n);s.extensions=[];let r=s.exo.get.bind(s.exo),o=this.state.t,l=this;s.exo.get=c=>c<=o?r(c):t===null?l.exo.expected(c,o):Rm(l,c,o,t),s.pending&&(s.policy=s.pending,s.pending=null);let a=[];for(let c=0;c<e;c++)s.step(),a.push(s.state.ind);return a}};function Rm(i,e,t,n){let s=i.exo.expected(e,t),r=o=>Dn(i.seed+n*7919,o,e);return{...s,demandNoise:r("fc:d")*.004,costNoise:r("fc:s")*.5,confB:s.confB*(1+r("fc:b")*.012),worldDemand:s.worldDemand*(1+r("fc:w")*.008)}}var Cm={cashRate:(i,e)=>`Cash rate ${e>i?"raised":"lowered"} from ${i.toFixed(2)}% to ${e.toFixed(2)}%`,purchasesAdj:(i,e)=>`Government purchases ${e>i?"increased":"decreased"} by $${Math.abs((e-i)*2700).toFixed(0)}bn a year`,transfersAdj:(i,e)=>`Transfer payments ${e>i?"increased":"decreased"} by $${Math.abs((e-i)*2700).toFixed(0)}bn a year`,incomeTax:(i,e)=>`Average income tax rate ${e>i?"raised":"cut"} from ${(i*100).toFixed(1)}% to ${(e*100).toFixed(1)}%`,companyTax:(i,e)=>`Company tax ${e>i?"raised":"cut"} to ${(e*100).toFixed(1)}%`,gst:(i,e)=>`GST changed to ${(e*100).toFixed(1)}%`,nom:(i,e)=>`Net overseas migration target set to ${e.toFixed(0)}k a year`,rbaMode:(i,e)=>e==="auto"?"Reserve Bank returned to independent rule-based setting":"Player takes direct control of the cash rate"};function rd(i,e,t=""){let n=[];for(let s of Object.keys(e)){let r=t?t+"."+s:s,o=i?.[s],l=e[s];if(l&&typeof l=="object"&&!Array.isArray(l)){n.push(...rd(o||{},l,r));continue}if(Array.isArray(l)){JSON.stringify(o)!==JSON.stringify(l)&&n.push({key:r,from:o,to:l,label:`${r} changed`});continue}if(typeof l=="number"?Math.abs((o??0)-l)>1e-9:o!==l){let a=Cm[s],c;if(a&&typeof o==typeof l)c=a(o,l);else if(r.startsWith("spend.")){let h=ti[s];c=`${h?h.label:s}: $${((o??0)*2700).toFixed(1)}bn \u2192 $${(l*2700).toFixed(1)}bn a year`}else r.startsWith("lab.")?c=`Hypothetical condition (not a policy): ${s} set to ${(l*100).toFixed(1)}%`:c=`${r}: ${Lu(o)} \u2192 ${Lu(l)}`;n.push({key:r,from:o,to:l,label:c})}}return n}var Lu=i=>typeof i=="number"?Math.abs(i)<1&&i!==0?i.toFixed(3):i.toFixed(2):String(i),Ic=[["AGR","Agriculture, forestry and fishing",2.6,2.2,.6,.12,.06,.4,.35,.02,0,.03,.6,.8,2.2],["MIN","Mining",12.5,2,.85,.1,.08,.3,.03,.1,0,.02,.85,1.75,4],["MAN","Manufacturing",5.6,6.4,.25,.35,.09,.5,.35,.2,.08,.1,.27,1,1.3],["EGW","Electricity, gas, water and waste services",2.4,1.2,.02,.1,.3,.3,.6,.25,0,.13,.02,1.3,4.5],["CON","Construction",7.5,9,0,.2,.03,1,.03,.37,.45,.15,0,1.05,.5],["WHO","Wholesale trade",3.9,2.6,.1,.25,.02,.5,.45,.2,.05,.05,.25,1.05,.7],["RET","Retail trade",4.4,9,.02,.2,.02,.6,.93,.03,0,.02,.02,.7,.6],["ACC","Accommodation and food services",2.4,6.6,.15,.1,.03,.6,.8,.02,0,.03,.15,.6,.8],["TRN","Transport, postal and warehousing",4.6,5.1,.15,.2,.12,.4,.4,.15,.02,.08,.35,1.05,2],["INF","Information media and telecommunications",2.2,1.5,.05,.15,.02,.3,.55,.25,0,.12,.08,1.2,2],["FIN","Financial and insurance services",8.4,3.8,.04,.05,.005,.5,.6,.2,.1,.05,.05,1.45,.8],["RHR","Rental, hiring and real estate (incl. dwelling ownership)",5.5,1.6,.01,.03,.01,.9,.75,.1,.12,.02,.01,1,8],["PRO","Professional, scientific and technical services",7.4,9,.08,.08,.01,.3,.25,.4,.05,.2,.1,1.25,.4],["ADM","Administrative and support services",3.1,3,.03,.06,.02,.4,.3,.3,.02,.3,.08,.85,.4],["PUB","Public administration and safety",5.3,6.6,0,.07,.015,.05,.02,0,0,.98,0,1.15,1.2],["EDU","Education and training",5,8,.2,.04,.015,.1,.25,0,0,.55,.2,1,.9],["HEA","Health care and social assistance",7.8,15.5,.01,.08,.015,.1,.35,0,0,.64,.01,.9,.6],["ART","Arts and recreation services",.8,1.8,.05,.08,.03,.5,.75,.02,0,.15,.08,.8,1.5],["OTH","Other services",1.6,3.7,.01,.1,.02,.4,.85,.05,0,.08,.02,.75,.6]],Im=Ic.reduce((i,e)=>i+e[2],0),Pm=Ic.reduce((i,e)=>i+e[3],0),gn=Ic.map(i=>{let e={C:i[8],Ibus:i[9],Idw:i[10],G:i[11],X:i[12]},t=e.C+e.Ibus+e.Idw+e.G+e.X;for(let n of Object.keys(e))e[n]/=t;return{id:i[0],name:i[1],gva:i[2]/Im,emp:i[3]/Pm,exportExposure:i[4],importDependence:i[5],energyIntensity:i[6],interestSensitivity:i[7],fd:e,wageRel:i[13],capitalIntensity:i[14]}}),Dm=gn.map(i=>i.id),Zb=Object.fromEntries(gn.map(i=>[i.id,i])),za=[{id:"NSW",name:"New South Wales",capital:"Sydney",pop:8.5,gsp:.31,uOffset:-.2,partRel:.99,housingRel:1.35,rentRel:1.15,wageRel:1.03,lean:0,houseSeats:46,senators:12,amenity:0,netInterstate:-24,nomShare:.355,urbanShare:.66,climate:{heat:.5,flood:.6,bushfire:.7,cyclone:.1,drought:.6,coastal:.5},tilt:{FIN:1.45,PRO:1.25,INF:1.35,RHR:1.15,MIN:.45,AGR:.75,WHO:1.1,TRN:1.05,ACC:1,PUB:.8},subregions:["Greater Sydney","Hunter","Illawarra","Riverina","Central West","North Coast"]},{id:"VIC",name:"Victoria",capital:"Melbourne",pop:7.05,gsp:.225,uOffset:.2,partRel:1,housingRel:.95,rentRel:.95,wageRel:.98,lean:3,houseSeats:38,senators:12,amenity:0,netInterstate:-6,nomShare:.3,urbanShare:.77,climate:{heat:.4,flood:.4,bushfire:.8,cyclone:0,drought:.5,coastal:.4},tilt:{MAN:1.3,EDU:1.25,HEA:1.1,MIN:.12,FIN:1.05,CON:1.15,ART:1.25,WHO:1.15,AGR:1,PUB:.75},subregions:["Greater Melbourne","Geelong","Gippsland","Ballarat & Bendigo","North West"]},{id:"QLD",name:"Queensland",capital:"Brisbane",pop:5.62,gsp:.19,uOffset:.1,partRel:1,housingRel:.95,rentRel:.98,wageRel:.96,lean:-4,houseSeats:30,senators:12,amenity:0,netInterstate:30,nomShare:.165,urbanShare:.5,climate:{heat:.7,flood:.9,bushfire:.4,cyclone:.8,drought:.6,coastal:.7},tilt:{MIN:1.05,ACC:1.3,AGR:1.3,CON:1.15,TRN:1.1,FIN:.6,PRO:.85,INF:.7,ART:1.1},subregions:["Greater Brisbane","Gold Coast","Sunshine Coast","Central Queensland","Far North Queensland"]},{id:"WA",name:"Western Australia",capital:"Perth",pop:3,gsp:.165,uOffset:-.4,partRel:1.04,housingRel:.85,rentRel:.95,wageRel:1.08,lean:0,houseSeats:16,senators:12,amenity:0,netInterstate:4,nomShare:.115,urbanShare:.79,climate:{heat:.7,flood:.2,bushfire:.5,cyclone:.6,drought:.7,coastal:.4},tilt:{MIN:3.3,CON:1,FIN:.45,MAN:.7,PRO:.75,AGR:1,ACC:.7,INF:.5,RHR:.8},subregions:["Greater Perth","Pilbara","Goldfields","South West","Kimberley"]},{id:"SA",name:"South Australia",capital:"Adelaide",pop:1.9,gsp:.057,uOffset:.3,partRel:.96,housingRel:.85,rentRel:.85,wageRel:.93,lean:3,houseSeats:10,senators:12,amenity:0,netInterstate:-2,nomShare:.045,urbanShare:.78,climate:{heat:.8,flood:.2,bushfire:.6,cyclone:0,drought:.8,coastal:.3},tilt:{MAN:1.35,AGR:1.6,HEA:1.25,PUB:1.2,EGW:1.4,MIN:.45,FIN:.6,PRO:.8},subregions:["Greater Adelaide","Iron Triangle","Riverland","Limestone Coast"]},{id:"TAS",name:"Tasmania",capital:"Hobart",pop:.58,gsp:.017,uOffset:.4,partRel:.93,housingRel:.75,rentRel:.8,wageRel:.9,lean:2,houseSeats:5,senators:12,amenity:0,netInterstate:0,nomShare:.008,urbanShare:.45,climate:{heat:.2,flood:.4,bushfire:.6,cyclone:0,drought:.3,coastal:.4},tilt:{AGR:2.6,EGW:2.4,ACC:1.4,HEA:1.3,MIN:.4,FIN:.4,PRO:.5,PUB:1.1},subregions:["Greater Hobart","Launceston & North","North West Coast"]},{id:"ACT",name:"Australian Capital Territory",capital:"Canberra",pop:.48,gsp:.025,uOffset:-.9,partRel:1.06,housingRel:1,rentRel:1.05,wageRel:1.12,lean:12,houseSeats:3,senators:2,amenity:0,netInterstate:0,nomShare:.008,urbanShare:1,climate:{heat:.4,flood:.1,bushfire:.6,cyclone:0,drought:.4,coastal:0},tilt:{PUB:6,PRO:1.3,EDU:1.5,MIN:.01,MAN:.2,AGR:.05,FIN:.45,WHO:.4},subregions:["Canberra"]},{id:"NT",name:"Northern Territory",capital:"Darwin",pop:.26,gsp:.011,uOffset:.2,partRel:1.05,housingRel:.6,rentRel:.9,wageRel:1.02,lean:1,houseSeats:2,senators:2,amenity:0,netInterstate:-2,nomShare:.004,urbanShare:.6,climate:{heat:.9,flood:.5,bushfire:.4,cyclone:.8,drought:.4,coastal:.5},tilt:{MIN:2.6,PUB:2,AGR:.9,CON:1.3,FIN:.25,MAN:.4,PRO:.6},subregions:["Greater Darwin","Katherine & Big Rivers","Central Australia"]}],Lm=za.reduce((i,e)=>i+e.pop,0),Nm=za.reduce((i,e)=>i+e.gsp,0),Fm=za.reduce((i,e)=>i+e.nomShare,0),It=za.map(i=>{let e=i.climate,t=(e.heat+e.flood+e.bushfire+e.cyclone+e.drought+e.coastal)/6;return{...i,popShare:i.pop/Lm,gspShare:i.gsp/Nm,nomShare:i.nomShare/Fm,climateExposure:t}}),Mr=It.map(i=>i.id),Jb=Object.fromEntries(It.map(i=>[i.id,i]));function ad(i,e,t,n=500,s=1e-13){let r=i.map(a=>a.slice()),o=e.length,l=t.length;for(let a=0;a<n;a++){for(let h=0;h<o;h++){let u=0;for(let f=0;f<l;f++)u+=r[h][f];let d=u>0?e[h]/u:0;for(let f=0;f<l;f++)r[h][f]*=d}let c=0;for(let h=0;h<l;h++){let u=0;for(let f=0;f<o;f++)u+=r[f][h];let d=u>0?t[h]/u:0;for(let f=0;f<o;f++)r[f][h]*=d}for(let h=0;h<o;h++){let u=0;for(let d=0;d<l;d++)u+=r[h][d];c=Math.max(c,Math.abs(u-e[h])/Math.max(1e-12,e[h]))}if(c<s)break}return r}function km(i){return It.map((e,t)=>gn.map(n=>i[t]*n.gva*(e.tilt[n.id]??1)))}var Um=ad(km(It.map(i=>i.gspShare)),It.map(i=>i.gspShare),gn.map(i=>i.gva)),od=(()=>{let i=It.map(t=>t.popShare*t.partRel*(1-(5+t.uOffset)/100)),e=i.reduce((t,n)=>t+n,0);return i.map(t=>t/e)})(),Bm=It.map((i,e)=>gn.map(t=>od[e]*t.emp*(i.tilt[t.id]??1))),Om=ad(Bm,od,gn.map(i=>i.emp)),Nu=Um.map(i=>i.map((e,t)=>e/gn[t].gva)),Fu=Om.map(i=>i.map((e,t)=>e/gn[t].emp)),ni=gn.length,ei=It.length,ku=.002,Uu=["C","Ibus","Idw","G","X"],jb=Object.fromEntries(Dm.map((i,e)=>[i,e])),pc=(i,e)=>{let t=i?i.slice(-3):[e,e,e];for(;t.length<3;)t.unshift(e);return t.push(e),t},mc=(i,e)=>i&&i.length>=4&&i[0]>0?(e/i[0]-1)*100:0;function zm(i,e){let t=i.p;return{base:{C:t.shares.C,Ibus:i.cal.ibus,Idw:i.cal.idwShare,G:e.gShare??.24,X:t.shares.X},energy0:e.energy||1,business0:i.cal.neutralCash+t.spreadBusiness,lfBase:null,amenity:null,wealthW:null}}function Gm(i,e,t,n,s,r){let o=t.env||{},l=o.sectors||{},a=n.Y,c={C:n.C,Ibus:n.Ibus,Idw:n.Idw,G:n.G,X:n.X},h={};for(let R of Uu)h[R]=Math.max(.05,c[R]/a/r.base[R]);let u=Math.log(Math.max(.2,(n.energy||1)/r.energy0)),d=((n.businessRate??r.business0)-r.business0)/100,f=Math.log(Math.max(.2,(o.commodityDemand??1)/(o.worldDemand??1))),p=Math.log(Math.max(.1,o.servicesX??1)),y=t.pol?.tariff||0,g=new Array(ni),m=0;for(let R=0;R<ni;R++){let L=gn[R],U=0;for(let G of Uu)U+=L.fd[G]*h[G];let B=U*(1+(l[L.id]||0));B*=Math.exp(-.6*L.energyIntensity*u-1.5*L.interestSensitivity*d),L.id==="MIN"&&(B*=Math.exp(.5*f)),L.id==="EDU"&&(B*=Math.exp(.15*p)),(L.id==="ACC"||L.id==="ART")&&(B*=Math.exp(.12*p)),L.id==="MAN"&&(B*=1+.004*y),g[R]=L.gva*Math.max(.02,B),m+=g[R]}let v=g.map(R=>R/m*a),b=o.commodityPrice??1,_=n.energy||1,T=gn.map(R=>R.id==="MIN"?Math.pow(b,.85):R.id==="AGR"?Math.pow(b,.3):R.id==="EGW"?Math.pow(_,.5):1),A=0;for(let R=0;R<ni;R++)A+=v[R]*T[R];let P=s?.empShare,I=new Array(ni),S=0;for(let R=0;R<ni;R++){let L=gn[R],U=L.emp*Math.pow(v[R]/(L.gva*a),.65);I[R]=P?P[R]+.35*(U-P[R]):U,S+=I[R]}let x=I.map(R=>R/S),E=x.map(R=>R*n.emp);return{va:v,price:T,nomTot:A,empShare:x,empI:E}}function Hm(i,e,t,n){let s=e.regions,r=s?.calib||zm(i,n),o=t.env||{},l=o.regions||{},a=n.Y,c=Gm(i,e,t,n,s,r),h={};for(let w=0;w<ni;w++){let M=gn[w],C=M.id,F=s?.industries?.[C],j=pc(F?.va4,c.va[w]);h[C]={va:c.va[w]*4,share:c.va[w]/a*100,nomShare:c.va[w]*c.price[w]/c.nomTot*100,emp:c.empI[w],empShare:c.empShare[w]*100,productivity:c.va[w]*4e9/Math.max(1e-6,c.empI[w]*1e6)/1e3,utilisation:c.va[w]/(M.gva*a)*100,growth:mc(F?.va4,c.va[w]),shock:(o.sectors?.[C]||0)*100,va4:j}}let u=s?Mr.map(w=>s.states[w].pop):It.map(w=>w.popShare*(e.pop??n.pop)),d=u.reduce((w,M)=>w+M,0),f=n.pop-d,p=t.nomQ??0,y=f-p,g=e.u??n.u,m=It.map((w,M)=>{let C=s?.states[w.id],F=C?C.u-g:w.uOffset,j=C?C.housingCostRel:w.housingRel;return-.25*F-.6*Math.log(j/w.wageRel)}),v=r.amenity;v||(v=It.map((w,M)=>w.netInterstate/1e3/4/(ku*u[M])-m[M]),r.amenity=v);let b=m.map((w,M)=>w+v[M]),_=b.reduce((w,M,C)=>w+M*u[C],0)/d,T=b.map((w,M)=>ku*u[M]*(w-_)),A=u.map((w,M)=>Math.max(.01,w+y*w/d+p*It[M].nomShare+T[M])),P=A.reduce((w,M)=>w+M,0);for(let w=0;w<ei;w++)A[w]*=n.pop/P;let I=A.map(w=>w/n.pop),S=I.map((w,M)=>w/(r.popShare0?r.popShare0[M]:w));r.popShare0||(r.popShare0=I.slice());let x=It.map((w,M)=>(1+(l[w.id]||0))*Math.pow(S[M],.85)),E=It.map((w,M)=>Math.pow(1+(l[w.id]||0),.8)*S[M]),R=new Array(ei).fill(0),L=new Array(ei).fill(0),U=It.map(()=>new Array(ni));for(let w=0;w<ni;w++){let M=0,C=0;for(let F=0;F<ei;F++)M+=Nu[F][w]*x[F],C+=Fu[F][w]*E[F];for(let F=0;F<ei;F++){let j=c.va[w]*Nu[F][w]*x[F]/M;U[F][w]=j,R[F]+=j,L[F]+=c.empI[w]*Fu[F][w]*E[F]/C}}let B=r.lfBase;if(!B){let w=0,M=It.map(C=>C.uOffset);for(let C=0;C<40;C++){let F=0,j=0;for(let ve=0;ve<ei;ve++){let re=1-(n.u+M[ve]+w)/100;F+=L[ve]/re,j+=L[ve]/(re*re)/100}let X=F-n.LF;if(Math.abs(X)<1e-12*n.LF)break;w-=X/j}B=It.map((C,F)=>L[F]/(1-(n.u+M[F]+w)/100)/n.LF/I[F]),r.lfBase=B}let G=B.map((w,M)=>w*I[M]),V=G.reduce((w,M)=>w+M,0),H=G.map(w=>w/V*n.LF),te=n.housing?.H??100,oe=n.housing?.R??100;if(!r.wealthW){let w=It.map(C=>C.popShare*C.housingRel),M=w.reduce((C,F)=>C+F,0);r.wealthW=w.map(C=>C/M)}let fe=a/(e.Y||a)-1,Ie=n.pop/d-1,ze=It.map((w,M)=>{let C=s?.states[w.id],F=C?.priceRel??1,j=C?R[M]*4/C.gsp-1:0,X=A[M]/u[M]-1;return F*Math.exp(.8*(X-Ie)+.15*(j-fe)-.01*Math.log(F)+.5*(l[w.id]||0))}),ye=ze.reduce((w,M,C)=>w+M*r.wealthW[C],0),de=ze.map(w=>w/ye),Y={},ne=n.P/100,me=n.Yd*4*1e9/(n.pop*1e6);for(let w=0;w<ei;w++){let M=It[w],C=M.id,F=s?.states[C],j=(1-L[w]/H[w])*100,X=pc(F?.gsp4,R[w]),ve=pc(F?.pop4,A[w]),re=te*de[w],Ee=M.housingRel*de[w];Y[C]={gsp:R[w]*4,gspShare:R[w]/a*100,gspGrowth:mc(F?.gsp4,R[w]),gspPerCapita:R[w]*4e9/(A[w]*1e6),pop:A[w],popShare:I[w]*100,popGrowth:mc(F?.pop4,A[w]),lf:H[w],emp:L[w],u:j,uGap:j-n.u,netInterstate:T[w]*4*1e3,nom:p*M.nomShare*4*1e3,dwellingPrice:re,priceRel:de[w],housingCostRel:Ee,medianPrice:900*(te/100)*Ee,rentIndex:oe*Math.pow(de[w],.6),priceToIncome:7.8*(te/100)*Ee/M.wageRel/(me*ne/(i.cal.ydAnnualNom0*1e9/(i.cal.pop0*1e6))),climateExposure:M.climateExposure,shock:(l[C]||0)*100,industryVA:U[w].map(Pe=>Pe*4),gsp4:X,pop4:ve}}let De=0,k=0;for(let w=0;w<ni;w++)De+=c.va[w],k+=c.empI[w];let he=0,Me=0,N=0,J=0,Q=0;for(let w=0;w<ei;w++)he+=R[w],Me+=L[w],N+=A[w],J+=H[w],Q+=H[w]*Y[Mr[w]].u;let q=(w,M)=>Math.abs(w-M)/Math.max(1e-9,Math.abs(M)),Z=Math.max(q(De,a),q(k,n.emp),q(he,a),q(Me,n.emp),q(N,n.pop),q(J,n.LF),q(Q/n.LF,n.u));n.regions={states:Y,industries:h,residual:Z,calib:r,empShare:c.empShare,synthetic:!0};let ae=n.ind;ae.miningShare=h.MIN.nomShare,ae.manufacturingShare=h.MAN.nomShare,ae.servicesShare=["WHO","RET","ACC","TRN","INF","FIN","RHR","PRO","ADM","PUB","EDU","HEA","ART","OTH"].reduce((w,M)=>w+h[M].nomShare,0);let ce=a*4e9/(n.pop*1e6),ge=0,Ne=-1e9,He=1e9;for(let w=0;w<ei;w++){let M=Y[Mr[w]];ge+=I[w]*Math.pow(M.gspPerCapita/ce-1,2),Ne=Math.max(Ne,M.u),He=Math.min(He,M.u)}ae.regionalDispersion=Math.sqrt(ge)*100,ae.stateUnempSpread=Ne-He,ae.regionalResidual=Z;for(let w of Vm)ae["va"+w]=h[w].va;for(let w of Mr)ae["u"+w]=Y[w].u,ae["pop"+w]=Y[w].pop}var Vm=["AGR","MIN","MAN","EGW","CON","RET","TRN","FIN","ACC","PRO"],Wm={id:"regions",when:i=>!!i.regions,finalize(i,e,t,n){Hm(i,e,t,n)}},tt=20,$i=3,Wt=tt*$i;function Xm(i){let e=[2.50662823884,-18.61500062529,41.39119773534,-25.44106049637],t=[-8.4736109309,23.08336743743,-21.06224101826,3.13082909833],n=[.3374754822726147,.9761690190917186,.1607979714918209,.0276438810333863,.0038405729373609,.0003951896511919,321767881768e-16,2888167364e-16,3960315187e-16],s=i-.5;if(Math.abs(s)<.42){let l=s*s;return s*(((e[3]*l+e[2])*l+e[1])*l+e[0])/((((t[3]*l+t[2])*l+t[1])*l+t[0])*l+1)}let r=i>.5?1-i:i;r=Math.log(-Math.log(r));let o=n[0]+r*(n[1]+r*(n[2]+r*(n[3]+r*(n[4]+r*(n[5]+r*(n[6]+r*(n[7]+r*n[8])))))));return i<.5?-o:o}var Xt=[];for(let i=0;i<tt;i++){let e=(i+.5)/tt,t=Xm(e),n=.58*Math.exp(-Math.pow((e-.18)/.17,2))+.04,s=.28*Math.exp(-e/.07),r=(1-n)*(.35+1.55*Math.pow(e,.7))*(1-.5*s)+n*.08,o=Math.exp(.42*t)*(.55+.45*Math.pow(e,.25)),l=2.8*Math.exp(-2.8*e)+.3,a=.2+.42*Math.pow(1-e,2)-.16*n+.25*s,c=(1-n)*(.08+.48*Math.pow(e,.6))*(1-s);a=Math.max(.08,a),c=Math.max(.03,c);let h=Math.max(.05,1-a-c),u=a+c+h,d=.02+.42*e*e+.08*n,f=1.55+1.45*e-.45*n-.2*s,p=.15+1.1*n+13*Math.pow(e,4.5),y=1.25*n*(1-.85*e)+.7*(1-n)*Math.exp(-2.6*e)*(f/2.4)+.02,g=.45+2.1*e,m=.25+1.6*n+3.2*e*e,v=Math.min(.97,.95-.5*Math.pow(e,.8)+.04*s);Xt.push({q:i,x:e,z:t,retiree:n,student:s,earners:r,wageRel:o,uExp:l,tenure:[a/u,c/u,h/u],investor:d,hhSize:f,capW:p,trW:y,home:g,depRel:m,mpc:v})}{let i=Xt.reduce((n,s)=>n+s.earners,0),e=Xt.reduce((n,s)=>n+s.earners*s.uExp,0)/i,t=Xt.reduce((n,s)=>n+s.earners*s.wageRel,0)/i;for(let n of Xt)n.uExp/=e,n.wageRel/=t}var Da=(()=>{let i=Xt.reduce((e,t)=>e+t.capW,0);return Xt.map(e=>e.capW/i)})(),gc=[.4,.8,1.7],Bu=[.3,.8,1.5],yc=[0,1,.12],xc=[0,1,1],Ym=i=>.5*(1+$m(i/Math.SQRT2));function $m(i){let e=i<0?-1:1;i=Math.abs(i);let t=1/(1+.3275911*i),n=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-i*i);return e*n}function Ou(i,e,t=21){let n=i.length,s=Array.from({length:n},(p,y)=>y).sort((p,y)=>i[p]-i[y]),r=0,o=0;for(let p=0;p<n;p++)r+=e[p],o+=Math.max(0,i[p])*e[p];let l=[0],a=[0],c=0,h=0,u=0;for(let p of s){let y=e[p]/r,g=Math.max(0,i[p])*e[p]/o;u+=y*(2*h+g),c+=y,h+=g,l.push(c),a.push(h)}let d=[],f=0;for(let p=0;p<t;p++){let y=p/(t-1);for(;f<l.length-2&&l[f+1]<y;)f++;let g=(y-l[f])/Math.max(1e-12,l[f+1]-l[f]);d.push(Math.min(1,Math.max(0,a[f]+g*(a[f+1]-a[f]))))}return{gini:1-u,lorenz:d}}var qm=.28;function zu(i,e,t,n){let s=0;for(let r=0;r<e.length;r++)s+=t[r]*Ym((Math.log(i)-Math.log(Math.max(1,e[r])))/qm);return s/n}function Km(i,e){let t=i.bins;if(e<=t[0].y)return t[0].rate*Math.max(0,e/t[0].y);for(let n=0;n<t.length-1;n++)if(e<t[n+1].y){let s=(e-t[n].y)/(t[n+1].y-t[n].y);return t[n].rate+s*(t[n+1].rate-t[n].rate)}return t[t.length-1].rate}var Pc=[["renters","Renters"],["mortgagors","Mortgage holders"],["outright","Outright owners"],["retirees","Retirees"],["investors","Property investors"],["low","Low income (bottom 40%)"],["middle","Middle income (middle 40%)"],["high","High income (top 20%)"],["students","Students"],["unemployed","Unemployed households"]],ld={};for(let[i]of Pc){let e=new Array(Wt).fill(0);for(let t=0;t<tt;t++){let n=Xt[t];for(let s=0;s<$i;s++){let r=t*$i+s;i==="renters"?e[r]=s===0?1:0:i==="mortgagors"?e[r]=s===1?1:0:i==="outright"?e[r]=s===2?1:0:i==="retirees"?e[r]=Math.min(1,n.retiree*(s===2?1.6:s===1?.35:.7)):i==="investors"?e[r]=s===0?0:Math.min(1,n.investor/(1-n.tenure[0])):i==="low"?e[r]=t<8?1:0:i==="middle"?e[r]=t>=8&&t<16?1:0:i==="high"?e[r]=t>=16?1:0:i==="students"&&(e[r]=Math.min(1,n.student*(s===0?2.2:.4)))}}ld[i]=e}function Zm(i,e,t,n){let s=i.p,r=i.cal,o=n.d;if(!o)return;let l=e.households,a=n.P/100,c=n.u,h=t.pol||i.policy,u=o.W,d=o.Pi+o.W,f=t.tInc,p=s.payout*(o.Pi-o.Tco-r.stateTaxBiz*d),y=f*u,g=.5*f*p,m=o.ub,v=t.ubiReal||0,b=o.TR-m-v,_=(t.otherTaxRate+r.stateTaxHH)*d,T=t.lumpTaxes||0,A=(n.housing?.Dh??r.Dh0)/a,P=A*n.mortgage/100/4,I=.5*(n.finance?.deposits??r.deposits0)/a,S=I*(n.depositRate??Math.max(0,n.cash-1))/100/4,x=(n.housing?.housingWealth??r.HW0)/a,E=l?.calib||{Kd0:p,mpc0:null},R=n.Ystar/r.Y0,L=.55*r.HW0*R*Math.pow(Math.max(.2,p/(E.Kd0*R)),.7),U=Rc(h,n.wageIndex??1),B=U.bins.reduce((W,Re)=>W+Re.y,0)/U.bins.length,G=l?.capShare||Da,V=n.pop*1e6/s.hhSize,H=new Array(tt),te=new Array(tt),oe=new Array(tt),fe=new Array(tt),Ie=new Array(tt),ze=new Array(tt),ye=new Array(tt),de=new Array(tt),Y=new Array(tt),ne=0,me=0,De=0,k=0,he=0,Me=0,N=0;for(let W=0;W<tt;W++){let Re=Xt[W];te[W]=Math.min(60,c*Re.uExp),H[W]=Re.earners*Re.wageRel*(1-te[W]/100),ne+=H[W],oe[W]=Re.earners*te[W]/100,me+=oe[W],fe[W]=Km(U,B*Re.wageRel),Ie[W]=Re.trW,De+=Ie[W],ze[W]=Math.max(1,Re.hhSize-.6*Re.x),k+=ze[W];let qe=0,Qe=0,st=0;for(let Oe=0;Oe<$i;Oe++)qe+=Re.tenure[Oe]*gc[Oe],Qe+=Re.tenure[Oe]*yc[Oe],st+=Re.tenure[Oe]*xc[Oe];ye[W]=Re.depRel*qe,he+=ye[W],de[W]=Re.home*(Qe+.45*Re.investor),Me+=de[W],Y[W]=Re.home*(st+.6*Re.investor),N+=Y[W]}let J=new Array(tt),Q=new Array(tt),q=new Array(tt),Z=new Array(tt),ae=new Array(tt),ce=new Array(tt),ge=new Array(tt),Ne=new Array(tt),He=new Array(tt),w=new Array(tt),M=new Array(tt),C=new Array(tt),F=new Array(tt),j=new Array(tt),X=new Array(tt),ve=0,re=0,Ee=p+P-S;for(let W=0;W<tt;W++)J[W]=u*H[W]/ne,ve+=J[W]*fe[W],He[W]=P*de[W]/Me,w[W]=S*ye[W]/he,q[W]=Ee*G[W]+w[W]-He[W],re+=Math.max(0,q[W])*fe[W],ae[W]=m*oe[W]/me+v*ze[W]/k+b*Ie[W]/De,M[W]=x*Y[W]/N,F[W]=I*ye[W]/he,j[W]=A*de[W]/Me,C[W]=L*G[W],X[W]=M[W]+F[W]+C[W]-j[W];let Pe=0,le=0,we=new Array(tt),$e=new Array(tt);for(let W=0;W<tt;W++)we[W]=Xt[W].mpc*Math.max(0,J[W]+q[W]+ae[W]),Pe+=we[W],$e[W]=Math.pow(Math.max(0,X[W]),1.25),le+=$e[W];let Ge=0,Le=0;for(let W=0;W<tt;W++)Q[W]=ve>0?y*J[W]*fe[W]/ve:0,Z[W]=re>0?g*Math.max(0,q[W])*fe[W]/re:0,ce[W]=_*we[W]/Pe,ge[W]=le>0?T*$e[W]/le:0,Ne[W]=J[W]-Q[W]+q[W]-Z[W]+ae[W]-ce[W]-ge[W],Ge+=Ne[W],Le+=Xt[W].mpc*Math.max(0,Ne[W]);let We=(Ge-n.Yd)/Math.max(1e-9,Math.abs(n.Yd)),z=Ne.map((W,Re)=>n.C*Xt[Re].mpc*Math.max(0,W)/Le),pe=Ne.map((W,Re)=>W-z[Re]),Ae=new Array(tt),Fe=0;for(let W=0;W<tt;W++)Ae[W]=Math.max(.3*L*Da[W],C[W]+.2*pe[W]),Fe+=Ae[W];let Se=Ae.map((W,Re)=>.97*W/Fe+.03*Da[Re]),ue=0,Ve=0,je=0,bt=0;for(let W=0;W<tt;W++){let Re=Ne[W]-q[W]+(Ee*Da[W]+w[W]-He[W]);ue+=Xt[W].mpc*Ne[W],je+=Ne[W],Ve+=Xt[W].mpc*Re,bt+=Re}n.hhMpcShift=Math.max(-.006,Math.min(.006,.5*(ue/je-Ve/bt)));let dt=new Array(Wt),Sn=new Array(Wt),en=new Array(Wt),xi=new Array(Wt),Cn=new Array(Wt),Gi=new Array(Wt),Hi=new Array(Wt),mr=new Array(Wt),Vi=new Array(Wt),gr=new Array(Wt),vs=31e3*(n.housing?.R??100)/100,Vn=E.thr||(E.thr={dsr:null,rent:null}),yr=[],Ra=[],Ca=new Array(Wt),vi=new Array(Wt),Ia=new Array(Wt);for(let W=0;W<tt;W++){let Re=Xt[W],qe=V/tt,Qe=0,st=0,Oe=0,xt=0;for(let rt=0;rt<$i;rt++)Qe+=Re.tenure[rt]*gc[rt],st+=Re.tenure[rt]*yc[rt],Oe+=Re.tenure[rt]*Bu[rt],xt+=Re.tenure[rt]*xc[rt];let lt=(Ne[W]+He[W]-w[W])/qe;for(let rt=0;rt<$i;rt++){let vt=W*$i+rt,Et=qe*Re.tenure[rt],on=gc[rt]/Qe,Mt=st>0?yc[rt]/st:0,ft=lt+w[W]/qe*on-He[W]/qe*Mt;dt[vt]=Et,Sn[vt]=ft,xi[vt]=Et*Re.hhSize;let mt=ft*a*4*1e9;en[vt]=mt/Math.sqrt(Re.hhSize);let ut=xt>0?M[W]/qe*xc[rt]/xt:0;Gi[vt]=j[W]/qe*Mt,Cn[vt]=ut+F[W]/qe*on+C[W]/qe*Bu[rt]/Oe-Gi[vt],Hi[vt]=He[W]/qe*Mt,Vi[vt]=Re.mpc,gr[vt]=z[W]/qe*(ft/Math.max(1e-12,Ne[W]/qe)),Ca[vt]=rt,Ia[vt]=te[W],rt===1?(vi[vt]=Hi[vt]*1.6/Math.max(1e-12,ft+Hi[vt]),yr.push([vi[vt],Et])):rt===0?(vi[vt]=vs*(.7+.6*Re.x)/Math.max(1,mt),Ra.push([vi[vt],Et])):vi[vt]=0}}if(Vn.dsr===null){let W=Re=>{let qe=0,Qe=0;for(let[st,Oe]of Re)qe+=st*Oe,Qe+=Oe;return qe/Qe};Vn.dsr=W(yr),Vn.rent=W(Ra)}for(let W=0;W<Wt;W++){let Re=Ca[W],qe=vi[W],Qe=.03;Re===1?Qe=1/(1+Math.exp(-(qe-Vn.dsr*1.3)/(Vn.dsr*.15))):Re===0&&(Qe=1/(1+Math.exp(-(qe-Vn.rent*1.15)/(Vn.rent*.15)))),mr[W]=Math.min(1,Qe+.6*Ia[W]/100)}let Wi=Ou(en,xi),xr=Ou(Cn,dt,11),D=0;for(let W=0;W<Wt;W++)D+=xi[W];let $=1e3,ie=1e7;for(let W=0;W<40;W++){let Re=Math.sqrt($*ie);zu(Re,en,xi,D)<.5?$=Re:ie=Re}let se=Math.sqrt($*ie),K=zu(.5*se,en,xi,D)*100,Te=(1-Wi.lorenz[18])*100,ke=Wi.lorenz[8]*100,Xe=Te/Math.max(1e-9,ke),Be={},Ke=n.Yd/V;for(let[W,Re]of Pc){let qe=0,Qe=0,st=0,Oe=0,xt=0,lt=0,rt=0,vt=0;if(W==="unemployed")for(let ft=0;ft<tt;ft++){let mt=Xt[ft],ut=V/tt,$t=Math.min(.9,mt.earners*te[ft]/100),En=ut*$t,Wn=mt.earners*(1-te[ft]/100)*ut,Jp=Wn>0?(J[ft]-Q[ft])/Wn:0,Su=mt.earners*te[ft]/100*ut,jp=Su>0?m*oe[ft]/me/Su:0,Eu=Math.max(0,Ne[ft]/ut-Jp+jp);qe+=En,Qe+=En*Eu,st+=En*X[ft]/ut,Oe+=En*j[ft]/ut,xt+=En*Math.min(.99,mt.mpc+.05),lt+=En*Math.min(1,.35+.6*te[ft]/100),rt+=En*Eu*Math.min(1,mt.mpc+.05),vt+=En*He[ft]/ut}else{let ft=ld[W];for(let mt=0;mt<Wt;mt++){let ut=dt[mt]*ft[mt];ut&&(qe+=ut,Qe+=ut*Sn[mt],st+=ut*Cn[mt],Oe+=ut*Gi[mt],xt+=ut*Vi[mt],lt+=ut*mr[mt],rt+=ut*gr[mt],vt+=ut*Hi[mt])}}let Et=qe>0?Qe/qe:0,on=l?.groups?.[W],Mt=on?.hist?[...on.hist.slice(-3),Et]:[Et,Et,Et,Et];Be[W]={label:Re,share:qe/V*100,households:qe/1e6,incomePerHH:Et*a*4*1e9,realIncomePerHH:Et*4*1e9,incomeRel:Et/Ke,incomeGrowth:on?.hist?.length>=4&&on.hist[0]>0?(Et/on.hist[0]-1)*100:0,wealthPerHH:qe>0?st/qe*a*1e9:0,debtPerHH:qe>0?Oe/qe*a*1e9:0,interestBurden:Qe>0?vt/(Qe+vt)*100:0,mpc:qe>0?xt/qe:0,stress:qe>0?lt/qe*100:0,consumptionPerHH:qe>0?rt/qe*a*4*1e9:0,hist:Mt}}let Ze=Xt.map((W,Re)=>({q:Re,yd:Ne[Re]*4,ydPerHH:Ne[Re]/(V/tt)*a*4*1e9,wage:J[Re]*4,capital:q[Re]*4,transfers:ae[Re]*4,taxes:(Q[Re]+Z[Re]+ce[Re]+ge[Re])*4,consumption:z[Re]*4,saving:pe[Re]*4,netWorthPerHH:X[Re]/(V/tt)*a*1e9,u:te[Re],mpc:W.mpc,tenure:W.tenure}));E.mpc0||(E.mpc0=ue/je),n.households={bins:Ze,groups:Be,capShare:Se,calib:E,gini:Wi.gini,wealthGini:xr.gini,poverty:K,top10:Te,bottom40:ke,palma:Xe,lorenz:Wi.lorenz,wealthLorenz:xr.lorenz,medianEqIncome:se,avgMpc:ue/je,residual:We,flows:{wages:u*4,wageTax:y*4,distributedProfits:p*4,capitalTax:g*4,mortgageInterest:P*4,depositInterest:S*4,transfers:o.TR*4,indirectTax:_*4,wealthTaxes:T*4,disposable:n.Yd*4},synthetic:!0};let Ye=n.ind;Ye.gini=Wi.gini,Ye.wealthGini=xr.gini,Ye.poverty=K,Ye.top10share=Te,Ye.bottom40share=ke,Ye.palma=Xe,Ye.mortgagorStress=Be.mortgagors.stress,Ye.renterStress=Be.renters.stress,Ye.householdResidual=We}var Jm={id:"households",when:i=>!!i.heterogeneity,finalize(i,e,t,n){Zm(i,e,t,n)}},Qb=Pc.map(([i,e])=>({id:i,label:e})),Oa=[{id:"renters",label:"Renters",weight:.2,bloc:"left"},{id:"mortgagors",label:"Mortgage holders",weight:.18,bloc:"centre"},{id:"retirees",label:"Retirees",weight:.18,bloc:"right"},{id:"investors",label:"Property investors",weight:.07,bloc:"right"},{id:"business",label:"Business",weight:.07,bloc:"right"},{id:"workers",label:"Unions & workers",weight:.15,bloc:"left"},{id:"students",label:"Students",weight:.06,bloc:"left"},{id:"regional",label:"Regional & mining communities",weight:.09,bloc:"right"}],eM=Oa.map(i=>i.id),jm={gov:"Government",opp:"Opposition",left:"Progressive crossbench",other:"Independents & minor parties"},kt=(i,e,t)=>Math.max(e,Math.min(t,i)),La=i=>1/(1+Math.exp(-i)),Qm=(i,e)=>kt((i.spend?.[e]??ti[e].base)/ti[e].base-1,-1,3),tn=(i,e)=>{let t=Qm(i,e);return Math.sign(t)*Math.log(1+Math.abs(t))*1.4},e0=i=>.5*(1+Math.tanh(.7978845608*(i+.044715*i*i*i)));function t0(i){let e=((i.nom??260)-260)/100,t=(i.ubi||0)/1e3;return{renters:[["Rent regulation",i.rentCap?6:0],["Negative gearing removed",i.negativeGearing===!1?3:0],["Public & social housing",4*tn(i,"publicHousing")],["Family payments & rent assistance",3*tn(i,"family")],["Planning reform",3*(i.planningReform||0)],["Migration levels",-2.5*e],["Universal basic income",.25*t],["Job guarantee",i.jobGuarantee?2:0],["GST rate",-60*((i.gst??.1)-.1)]],mortgagors:[["First home buyer grant",.25*(i.fhbGrant||0)],["Stamp duty replaced by land tax",2*(i.stampDutySwitch||0)],["Land tax",-3*(i.landTax||0)],["Childcare",2.5*tn(i,"childcare")],["Schools",1.5*tn(i,"schools")],["GST rate",-50*((i.gst??.1)-.1)],["Income tax (average rate)",-40*(i.taxMode==="brackets"?0:(i.incomeTax??.235)-.235)]],retirees:[["Age pension",6*tn(i,"pensions")],["Healthcare",3*tn(i,"health")],["Inheritance tax",-40*(i.inheritanceTax||0)],["Wealth tax",-3*(i.wealthTax||0)],["Land tax",-4*(i.landTax||0)],["Capital gains discount",8*((i.cgtDiscount??.5)-.5)],["GST rate",-50*((i.gst??.1)-.1)]],investors:[["Negative gearing removed",i.negativeGearing===!1?-10:0],["Capital gains discount",24*((i.cgtDiscount??.5)-.5)],["Land tax",-8*(i.landTax||0)],["Rent regulation",i.rentCap?-6:0],["Wealth tax",-4*(i.wealthTax||0)],["Foreign buyer ban",i.foreignBuyerBan?-2:0],["Planning reform",-1.5*(i.planningReform||0)]],business:[["Company tax",-60*((i.companyTax??.3)-.3)],["Deregulation",5*(i.deregulation||0)],["Competition enforcement",-2.5*(i.competition||0)],["Minimum wage",-.3*(i.minimumWage||0)],["Labour market reform",4*(i.labourReform||0)],["Carbon price",-.06*(i.carbonPrice||0)],["Public ownership",-6*(i.publicOwnership||0)],["Tariffs (input costs)",-.25*(i.tariff||0)],["Resource rent tax",-10*(i.resourceRent||0)],["Industry assistance",2*tn(i,"industry")],["Infrastructure",1.5*tn(i,"infrastructure")],["Job guarantee (labour competition)",i.jobGuarantee?-3:0],["Wealth tax",-2*(i.wealthTax||0)]],workers:[["Minimum wage",.35*(i.minimumWage||0)],["Labour market reform",-5*(i.labourReform||0)],["Job guarantee",i.jobGuarantee?5:0],["Public ownership",3*(i.publicOwnership||0)],["Deregulation",-3*(i.deregulation||0)],["Tariff protection",.2*Math.min(15,i.tariff||0)],["Unemployment benefits",4*((i.ubRate??1)-1)],["Vocational training",2*tn(i,"vocational")],["Migration levels",-1.5*e],["Company tax",15*((i.companyTax??.3)-.3)]],students:[["Universities",4*tn(i,"universities")],["Vocational education",2*tn(i,"vocational")],["Rent regulation",i.rentCap?3:0],["Universal basic income",.3*t],["Climate action (carbon price)",.04*Math.min(100,i.carbonPrice||0)],["Environmental protection",1.5*tn(i,"environment")],["Student visa cap",i.studentCap?-1:0]],regional:[["Resource rent tax",-10*(i.resourceRent||0)],["Carbon price",-.06*(i.carbonPrice||0)],["Energy transition",-2*(i.energyReform||0)],["Agricultural support",3*tn(i,"agriculture")],["Regional development",3*tn(i,"regional")],["Transport",1.5*tn(i,"transport")],["Tariffs",.1*Math.min(15,i.tariff||0)]]}}var n0=i=>kt(i.reduce((e,[,t])=>e+(Number.isFinite(t)?t:0),0),-25,25);function i0(i,e,t){let n=e.ind,s=i.p,r=i.cal,o=e.households?.groups,l=r.neutralCash+s.spreadMortgage,a=r.neutralCash+s.spreadBusiness,c=n.unemployment,h=n.cpi,u=(m,v)=>o?.[m]?o[m].incomeGrowth:v,d=n.realWageGrowth??.5,f=n.rentInflation??h,p=kt(n.dwellingPriceYoY??0,-20,20),y=0;if(e.regions){let m=0;for(let v of["QLD","WA","TAS","NT"]){let b=e.regions.states[v];y+=b.uGap*b.lf,m+=b.lf}y/=m}let g=(t.env?.sectors?.AGR||0)+(t.env?.sectors?.MIN||0);return{renters:[["Rent inflation",-1.2*(f-3)],["Rent-to-income",-.5*((n.rentToIncome??28)-28)],["Real incomes",2*(u("renters",d)-1)],["Jobs",-1.5*(c-5)]],mortgagors:[["Mortgage rates",-3*(e.mortgage-l)],["House prices",.2*p],["Mortgage stress",-.3*((n.mortgageStress??15)-15)],["Real incomes",1.5*(u("mortgagors",d)-1)],["Jobs",-1*(c-5)]],retirees:[["Cost of living",-3*Math.max(0,h-3)],["Deposit rates",.8*((e.depositRate??e.cash)-(l-s.spreadMortgage+s.spreadDeposit))],["House prices",.1*p],["Real incomes",1.2*(u("retirees",.5)-.5)]],investors:[["House prices",.5*p],["Interest rates",-1.5*(e.mortgage-l)],["Rents",.4*(f-3)]],business:[["Growth",2*((n.gdpGrowth??2.3)-2.3)],["Financial stress",-.15*((n.fsi??15)-15)],["Borrowing costs",-1.5*(e.businessRate-a)],["Skills shortages",-.08*Math.max(0,(n.skillShortage??50)-50)]],workers:[["Unemployment",-4*(c-5)],["Real wages",3*d],["Underemployment",-.8*((n.underemployment??6.2)-6.2)]],students:[["Youth jobs",-.8*((n.youthUnemployment??10)-10)],["Rents",-.8*(f-3)],["Real incomes",1*(u("students",.5)-.5)]],regional:[["Commodity prices",.08*((n.commodityPrices??100)-100)],["Regional jobs",-2.5*y-1*(c-5)],["Growth",1*((n.gdpGrowth??2.3)-2.3)],["Farm & mine shocks",40*g]]}}function s0(i,e){let t=(i-50)/100,n=.345+.85*t,s=.335-.85*t,r=kt(.12+e,.05,.25);n=kt(n,.12,.65),s=kt(s,.12,.65);let o=Math.max(.05,1-n-s-r),l=n+s+r+o;return{gov:n/l,opp:s/l,left:r/l,other:o/l}}function Gu(i,e){let t=1/(e+1),n={},s=[],r=0;for(let[o,l]of Object.entries(i)){let a=Math.floor(l/t);n[o]=a,r+=a,s.push([o,l/t-a])}s.sort((o,l)=>l[1]-o[1]);for(let o=0;r<e;o=(o+1)%s.length)n[s[o][0]]++,r++;for(;r>e;){let o=Object.keys(n).sort((l,a)=>n[a]-n[l])[0];n[o]--,r--}return n}function Hu(i,e){let t={};for(let n of It){let s=e.regions?.states?.[n.id];t[n.id]=i+n.lean-(s?.6*kt(s.uGap,-4,4):0)}return t}function r0(i,e){let t={},n=[],s=0;for(let c of It){let h=e0((i[c.id]-50)/6.5),u=c.houseSeats*(1-e),d=u*h,f=u*(1-h),p=c.houseSeats*e;n.push([c.id,d,f,p]),s+=c.houseSeats}let r={gov:0,opp:0,cross:0};for(let[,c,h,u]of n)r.gov+=c,r.opp+=h,r.cross+=u;let o={gov:Math.floor(r.gov),opp:Math.floor(r.opp),cross:Math.floor(r.cross)},l=s-o.gov-o.opp-o.cross,a=Object.entries(r).map(([c,h])=>[c,h-Math.floor(h)]).sort((c,h)=>h[1]-c[1]);for(let c=0;l>0;c++,l--)o[a[c%3][0]]++;for(let[c,h,u,d]of n)t[c]={gov:h,opp:u,cross:d};return{...o,byState:t}}function a0(){let i={gov:3,opp:2,left:1,other:0},e={gov:2,opp:2,left:1,other:1},t={gov:2,opp:3,left:1,other:0},n={NSW:[e,i],VIC:[e,i],QLD:[{gov:2,opp:2,left:0,other:2},t],WA:[t,e],SA:[e,e],TAS:[e,i],ACT:[{gov:1,opp:0,left:0,other:1}],NT:[{gov:1,opp:1,left:0,other:0}]};return{byState:structuredClone(n)}}function vc(i){let e={gov:0,opp:0,left:0,other:0};for(let t of Object.values(i.byState))for(let n of t)for(let s of Object.keys(e))e[s]+=n[s];return e}function o0(i,e){let t=i.senate.totals,n=T=>T.reduce((A,P)=>A+e[P],0)/T.length,s=n(["renters","workers","students"]),r=n(["business","investors","retirees","regional","mortgagors"]),o=0,l=0;for(let T of Oa)o+=Math.abs(e[T.id]),l+=T.weight*e[T.id];let a=1.6*Math.exp(-o),c=La(.35*r-.2*s-1.1+a),h=La(.35*s-.25*r-.2+a),u=La(.9*l+.04*(i.capital-50)+.03*(i.approval-46)-.3+.5*a),d=t.opp,f=t.left,p=t.other,y=Math.floor((t.gov+d+f+p)/2)+1,g=[];{let T=1;for(let A=0;A<=p;A++)g.push(T*Math.pow(u,A)*Math.pow(1-u,p-A)),T=T*(p-A)/(A+1)}let m=T=>{let A=0;for(let P=Math.max(0,T);P<=p;P++)A+=g[P];return T>p?0:A},v=0;for(let T of[0,1])for(let A of[0,1]){let P=(T?c:1-c)*(A?h:1-h);v+=P*m(y-t.gov-T*d-A*f)}v=kt(v,0,1);let b=(1-v)*.7*La(.04*(i.capital-50)+.3*(1-Math.abs(s-r)/5)),_=t.gov+d*c+f*h+p*u;return{pPass:v,pAmend:b,pReject:1-v-b,expectedYes:_,needed:y,blocs:{opp:c,left:h,other:u}}}function l0(i,e){return e.reduce((t,n)=>t?.[n],i)}function cd(i,e,t=[]){let n=Array.isArray(e)?[]:{};for(let[s,r]of Object.entries(e)){let o=[...t,s];if(r&&typeof r=="object"&&!Array.isArray(r))n[s]=cd(i,r,o);else if(typeof r=="number"){let l=l0(i,o);n[s]=typeof l=="number"?l+.5*(r-l):r}else n[s]=r}return n}function c0(i,e,t,n,s){let r=e.politics,o=!i.scenario?.politicsOff,l=t.pol||i.policy,a=n.t,c=t.env||{},h=t0(l),u=i0(i,n,t),d={};for(let x of Oa){let E=kt(u[x.id].reduce((V,[,H])=>V+(Number.isFinite(H)?H:0),0),-35,35),R=n0(h[x.id]),L=kt(50+E+R,2,98),U=r?.groups?.[x.id]?.satisfaction,B=U===void 0?L:U+.2*(L-U),G=[...u[x.id],...h[x.id]].filter(([,V])=>Math.abs(V)>.05).sort((V,H)=>Math.abs(H[1])-Math.abs(V[1])).slice(0,4).map(([V,H])=>({label:V,value:Math.round(H*10)/10}));d[x.id]={label:x.label,weight:x.weight,bloc:x.bloc,satisfaction:B,target:L,outcome:E,policy:R,drivers:G}}let f=0;for(let x of Oa)f+=x.weight*d[x.id].satisfaction;let p=n.ind,y=52-3*(p.unemployment-5)-2*Math.max(0,p.cpi-3)+1.5*kt((p.gdpGrowth??2.3)-2.3,-6,6)+1*kt(p.realWageGrowth??0,-5,5),g=r?r.honeymoon*.8:0,m=(r?r.shock*.8:0)+(s?0:c.approval||0),v=r?r.quartersInOffice+1:12,b=-.4*Math.max(0,v/4-6),_=kt(.6*f+.4*y-4+g+m+b,5,85),T=r?r.approval+.3*(_-r.approval):_,A=kt(50+.45*(T-46),25,75),P=r?r.capital:60;s||(P=kt(P+.6+.1*(T-45),0,100));let I=r?.senate?{byState:r.senate.byState}:a0();I.totals=vc(I);let S={constraints:o,approval:T,approvalTarget:_,mood:y,honeymoon:g,shock:m,fatigue:b,capital:P,quartersInOffice:v,groups:d,tpp:A,stateSupport:Hu(A,n),nextElection:r?.nextElection??i.scenario?.firstElection??6,electionCycle:12,house:r?.house||{gov:78,opp:58,cross:14},senate:I,elections:r?.elections||[],termsWon:r?.termsWon??0,governmentChanges:r?.governmentChanges??0,lastElection:r?.lastElection||null,lostOffice:!1,pending:[],resolved:r?.resolved||[],billCounter:r?.billCounter||0,parties:jm,synthetic:!0};for(let x of r?.pending||[]){if(x.proposedAt>=a){S.pending.push(x);continue}let E=o?o0(S,x.stance):{pPass:1,pAmend:0,pReject:0},R=Ss(i.seed,"senate:"+x.id,a),L=R<E.pPass?"passed":R<E.pPass+E.pAmend?"amended":"rejected",U=L==="passed"?x.changes:L==="amended"?cd(i.policy,x.changes):null;U&&x.autoApply&&typeof i.stage=="function"&&i.stage(U,`${x.title} (${L==="passed"?"passed by":"amended in"} the Senate)`),L==="rejected"&&o&&(S.capital=kt(S.capital-3,0,100));let B={id:x.id,title:x.title,proposedAt:x.proposedAt,resolvedAt:a,outcome:L,draw:R,odds:E,applied:U};S.resolved=[...S.resolved.slice(-29),B],i.log?.push({t:a,type:"senate",text:`Senate: ${x.title} ${L}`})}if(!s&&o&&a>=S.nextElection){let x=1.6*Dn(i.seed,"election",a),E=-.5*Math.max(0,S.termsWon-2),R=kt(50+.45*(T-46)+x+E,25,75),L=Hu(R,n),U=kt(.08+.004*(55-f),.03,.2),B=r0(L,U),G=.0015*((d.renters.satisfaction+d.students.satisfaction)/2<45?45-(d.renters.satisfaction+d.students.satisfaction)/2:0)+8e-4*((l.carbonPrice||0)<20?10:0),V={};for(let oe of It){let fe=s0(L[oe.id],G);oe.senators===2?V[oe.id]=[Gu(fe,2)]:V[oe.id]=[I.byState[oe.id][1],Gu(fe,6)]}S.senate={byState:V},S.senate.totals=vc(S.senate);let H=B.gov>=76||B.gov>B.opp&&B.gov+B.cross*.5>=76,te={t:a,date:n.date,tpp:R,house:{gov:B.gov,opp:B.opp,cross:B.cross},senate:{...S.senate.totals},won:H,majority:B.gov>=76,stateTpp:L};if(S.house=te.house,S.lastElection=te,S.elections=[...S.elections,te],S.nextElection=a+12,H)S.termsWon+=1,S.honeymoon=4,S.capital=kt(S.capital+15,0,100);else{S.lostOffice=!0,S.governmentChanges+=1,S.termsWon=0,S.quartersInOffice=0,S.honeymoon=7,S.capital=55;let oe=S.house;S.house={gov:oe.opp,opp:oe.gov,cross:oe.cross};let fe=Ie=>({gov:Ie.opp,opp:Ie.gov,left:Ie.left,other:Ie.other});for(let Ie of Mr)S.senate.byState[Ie]=S.senate.byState[Ie].map(fe);S.senate.totals=vc(S.senate)}i.log?.push({t:a,type:"election",text:`Federal election: Government ${H?"re-elected":"defeated"} (2PP ${R.toFixed(1)}%, ${B.gov} of 150 seats)`})}n.politics=S,p.approval=T,p.politicalCapital=S.capital,p.tppPoll=A,p.groupSatisfaction=f}var h0={id:"politics",when:i=>!!i.politics,finalize(i,e,t,n,s){c0(i,e,t,n,s)}};Sr.registerExtension(Wm);Sr.registerExtension(Jm);Sr.registerExtension(h0);var hd=["January","February","March","April","May","June","July","August","September","October","November","December"],u0=[2,4,5,7,8,9,11,12],d0=5,f0=12,p0=7,m0=[1,4,7,10],g0=["summer","summer","autumn","autumn","autumn","winter","winter","winter","spring","spring","spring","summer"];function y0(i){return Number.isInteger(i?.year)&&[1,4,7,10].includes(i?.month)}function x0(i){let e=(i.month-1)/3+1;return e===1?{year:i.year-1,q:4}:{year:i.year,q:e-1}}function wr(i,e){let t=e.year*12+(e.month-1)+i,n=Math.floor(t/12),s=t%12+1,r=(i%3+3)%3,o=Math.floor((s-1)/3)+1,l=s>=7?n:n-1;return{m:i,year:n,month:s,monthName:hd[s-1],date:`${n}-${String(s).padStart(2,"0")}`,quarter:`${n}Q${o}`,q:o,k:r,t:1+Math.floor(i/3),season:g0[s-1],wetSeasonNorth:s>=11||s<=4,financialYear:`${l}-${String((l+1)%100).padStart(2,"0")}`,flags:{rbaMeeting:u0.includes(s),budget:s===d0,myefo:s===f0,wageReview:s===p0,cpiRelease:m0.includes(s),quarterEnd:r===2}}}function _c(i,e){for(let t=1;t<=12;t++)if(wr(i+t,e).flags.rbaMeeting)return t;return 12}var qt={kurrajong:{id:"kurrajong",title:"Kurrajong Downs",kind:"farm",town:"Dalby",area:"Darling Downs",state:"QLD",industry:"AGR",commodities:["beef","wheat","barley","cotton"],rateKey:"farmRate",rateMargin:.6,weatherZone:"qldInland",basin:null,feedback:{channel:"X",weight:.002}},mountainside:{id:"mountainside",title:"Mountainside",kind:"developer",town:"Jindabyne",area:"Snowy Monaro",state:"NSW",industry:"CON",commodities:[],rateKey:"devFinanceRate",rateMargin:2,weatherZone:"alpine",basin:null,feedback:{channel:"Idw",weight:.004}},restaurants:{id:"restaurants",title:"Kevin and Fred's restaurant group",kind:"hospitality",town:"Lorne",area:"Great Ocean Road",state:"VIC",industry:"ACC",commodities:["beef","lamb","wineBulk"],rateKey:"businessRate",rateMargin:0,weatherZone:"vicCoast",basin:null,feedback:{channel:"C",weight:5e-4}},mine:{id:"mine",title:"Pilbara iron ore mine",kind:"mine",town:"Tom Price",area:"Pilbara",state:"WA",industry:"MIN",commodities:["ironOre","oil"],rateKey:"businessRate",rateMargin:0,weatherZone:"pilbara",basin:null,feedback:{channel:"X",weight:.03}},vineyard:{id:"vineyard",title:"Riverland vineyard",kind:"vineyard",town:"Renmark",area:"Riverland",state:"SA",industry:"AGR",commodities:["wineBulk"],rateKey:"farmRate",rateMargin:.6,weatherZone:"riverland",basin:"murray",feedback:{channel:"X",weight:.001}}},bc=Object.keys(qt),Ms={ironOre:{label:"Iron ore",weight:.34,beta:1.25,rho:.94,sd:.03,level:1,drift:0},coal:{label:"Coal",weight:.2,beta:1.05,rho:.94,sd:.035,level:1,drift:0},lng:{label:"LNG",weight:.2,beta:.85,rho:.95,sd:.03,level:1,drift:0},gold:{label:"Gold",weight:.08,beta:.2,rho:.96,sd:.02,level:1,drift:0},lithium:{label:"Lithium",weight:.03,beta:1.1,rho:.95,sd:.06,level:1,drift:0},wheat:{label:"Wheat",weight:.04,beta:.45,rho:.92,sd:.03,level:1,drift:0},barley:{label:"Barley",weight:.01,beta:.45,rho:.92,sd:.03,level:1,drift:0},beef:{label:"Beef",weight:.04,beta:.35,rho:.94,sd:.022,level:1,drift:0},lamb:{label:"Lamb",weight:.015,beta:.3,rho:.94,sd:.025,level:1,drift:0},wool:{label:"Wool",weight:.01,beta:.4,rho:.94,sd:.025,level:1,drift:0},cotton:{label:"Cotton",weight:.01,beta:.45,rho:.92,sd:.03,level:1,drift:0},wineBulk:{label:"Bulk wine",weight:.005,beta:.15,rho:.97,sd:.012,level:.72,drift:-.01}},ws=Object.keys(Ms);function v0(){let i={};for(let e of ws)i[e]=0;return{dev:i,shocks:[],index:null}}function Vu(i,e,t,n,s){let r=Math.log(n);i.shocks=(i.shocks||[]).filter(u=>e<u.start+u.months+36);let o={};for(let u of ws){let d=Ms[u];i.dev[u]=d.rho*i.dev[u]+d.sd*Dn(t,"ozbot:com:"+u,e);let f=0;for(let p of i.shocks){if(p.item!==u||e<p.start)continue;let y=e-(p.start+p.months);f+=Math.log(1+p.pct/100)*(y<0?1:Math.pow(.85,y+1))}o[u]=d.level*Math.exp((d.beta-1)*r+i.dev[u]+d.drift*e/12+f)}let l=0;for(let u of ws)l+=Ms[u].weight;let a=0;for(let u of ws)a+=Ms[u].weight*o[u]/Ms[u].level;let c=n*l/a,h={};for(let u of ws)h[u]=100*o[u]*c;return h.oil=100*s,i.index=h,i}function _0(i,e,t,n,s){if(!Ms[e])throw new Error("Unknown commodity: "+e);i.shocks.push({item:e,pct:t,start:n,months:Math.max(1,s|0)})}var In=(i,e,t)=>Math.max(e,Math.min(t,i)),Dc={qldInland:{label:"Darling Downs and inland Queensland",state:"QLD",enso:.55,iod:.15,fire:{8:.4,9:.8,10:1,11:.8,12:.5}},qldCoast:{label:"Queensland coast and tropics",state:"QLD",enso:.5,iod:.05,fire:{8:.3,9:.6,10:.7,11:.4},cyclone:.5},nswCoast:{label:"New South Wales coast",state:"NSW",enso:.45,iod:.2,fire:{9:.4,10:.7,11:.9,12:1,1:.9,2:.5}},alpine:{label:"Snowy Mountains",state:"NSW",enso:.4,iod:.3,fire:{11:.4,12:.8,1:1,2:.9,3:.4},snow:!0},vicCoast:{label:"Victorian coast and Otways",state:"VIC",enso:.35,iod:.4,fire:{12:.6,1:1,2:1,3:.6}},riverland:{label:"Riverland and Murray",state:"SA",enso:.35,iod:.45,fire:{11:.4,12:.8,1:1,2:.9,3:.4}},pilbara:{label:"Pilbara",state:"WA",enso:.25,iod:.1,fire:{9:.3,10:.5,11:.5},cyclone:.6},swWA:{label:"South-west Western Australia",state:"WA",enso:.1,iod:.3,fire:{12:.7,1:1,2:1,3:.6}},tas:{label:"Tasmania",state:"TAS",enso:.2,iod:.3,fire:{12:.4,1:.8,2:.8,3:.4}},topEnd:{label:"Top End",state:"NT",enso:.45,iod:.05,fire:{6:.5,7:.8,8:1,9:1,10:.7},cyclone:.7},centre:{label:"Central Australia",state:"NT",enso:.4,iod:.1,fire:{9:.4,10:.6,11:.6,12:.4}}},Lc=Object.keys(Dc),b0={NSW:"nswCoast",VIC:"vicCoast",QLD:"qldCoast",WA:"swWA",SA:"riverland",TAS:"tas",NT:"topEnd",ACT:"alpine"};function M0(){let i={};for(let e of Lc)i[e]={rainfallAnomaly:0,soilMoisture:.5,fireDanger:0,heat:0,cycloneRisk:0,snowDepth:0,fuelLoad:.5};return{ensoIdx:0,iodIdx:0,enso:0,iod:0,zones:i,waterAllocation:{murray:100}}}var Wu=i=>i>.5?1:i<-.5?-1:0;function w0(i,e,t,n){let s=n.month,r=s>=3&&s<=5?.8:.94;i.ensoIdx=In(r*i.ensoIdx+.22*Dn(t,"ozbot:enso",e),-2,2),i.iodIdx=In((s>=12||s<=4?.5:.88)*i.iodIdx+.25*Dn(t,"ozbot:iod",e)+.08*i.ensoIdx,-2,2),i.enso=Wu(i.ensoIdx),i.iod=Wu(i.iodIdx);let o=0;for(let a of Lc){let c=Dc[a],h=i.zones[a],u=In(-c.enso*i.ensoIdx-c.iod*i.iodIdx+.45*Dn(t,"ozbot:rain:"+a,e),-1,1);h.rainfallAnomaly=u,h.soilMoisture=In(h.soilMoisture+.1*u+.03*(.5-h.soilMoisture),0,1),h.heat=In(.3*i.ensoIdx-.25*u+.4*Dn(t,"ozbot:heat:"+a,e),-1,1),h.fuelLoad=In(h.fuelLoad+.02*(u>0?u:0)+.004-.01*(h.fireDanger>.7?1:0),0,1);let d=c.fire[s]||0;if(h.fireDanger=In(d*(.25+.75*(1-h.soilMoisture))*(.75+.35*Math.max(0,h.heat))*(.7+.6*h.fuelLoad),0,1),h.cycloneRisk=c.cyclone&&n.wetSeasonNorth?In(c.cyclone*(.5-.25*i.ensoIdx)*(s<=3?1.2:.7),0,1):0,c.snow){let f=s>=6&&s<=9?[.45,.85,1,.7][s-6]:s===10?.2:0;h.snowDepth=In(f*(.75+.35*u-.25*h.heat-.08*i.ensoIdx),0,1.2)}(a==="riverland"||a==="alpine"||a==="vicCoast")&&(o+=h.soilMoisture/3)}let l=In(100*(.25+1.5*o),20,100);return i.waterAllocation.murray=In(i.waterAllocation.murray+.25*(l-i.waterAllocation.murray),0,100),i}var Xi=i=>Math.round(i*100)/100;function Mc(i,e){let t=i.zones[e];if(!t)return null;let n={rainfallAnomaly:Xi(t.rainfallAnomaly),soilMoisture:Xi(t.soilMoisture),fireDanger:Xi(t.fireDanger),heat:Xi(t.heat),cycloneRisk:Xi(t.cycloneRisk),fuelLoad:Xi(t.fuelLoad)};return Dc[e].snow&&(n.snowDepth=Xi(t.snowDepth)),n}var Xu=(i,e,t)=>Math.max(e,Math.min(t,i)),S0=Math.pow(.75,4/8),ii={hawk:{label:"Hawk",taylorPi:2,taylorY:.25,note:"puts more weight on inflation"},balanced:{label:"Balanced",taylorPi:1.5,taylorY:.5,note:"weighs inflation and jobs as the engine does"},dove:{label:"Dove",taylorPi:1.2,taylorY:.8,note:"puts more weight on jobs and growth"}};function E0(){return{neutralAdj:0,decisions:[],lastChangeM:null}}function Yu(i,e,t,n){let s=ii[n.stance]||ii.balanced,r={...i.p,taylorRho:S0,taylorPi:s.taylorPi,taylorY:s.taylorY},o={...i.cal,neutralCash:i.cal.neutralCash+(n.driftFix?e.neutralAdj:0)},l=t.piE<=3?Math.max(0,n.lookThrough||0):0,a={ind:{cpi:t.cpi-l,moneyGrowth:t.moneyGrowth},piE:t.piE,gapEst:t.gapEst,gap:t.gap,fsi:t.fsi,ngdpGap:t.ngdpGap,cash:n.cashNow},c=id(a,i.effectivePolicy,r,o,{worldRate:t.worldRate}),h=t.gapEst<0?r.phNeg*t.gapEst:r.phPos*t.gapEst+r.phConv*t.gapEst*t.gapEst,u=.5*(t.cpi-l)+.5*(t.piE+h*.5),d=s.taylorPi*(u-r.piTarget)+s.taylorY*t.gapEst;return{rate:c,change:c-n.cashNow,target:o.neutralCash+d,neutral:o.neutralCash,pressure:d,piF:u,miss:t.cpi-l-r.piTarget,lookedThrough:l}}function T0(i,e){i.neutralAdj=Xu(i.neutralAdj+.015*Xu(e,-2,2),-1.5,1.5)}var wc=i=>i.toFixed(2)+"%";function Sc(i,e,t,n="Reserve Bank"){let s=Math.round((i.rate-t)*100),r=e.cpi>3?`inflation at ${e.cpi.toFixed(1)}% is above the 2 to 3% target`:e.cpi<2?`inflation at ${e.cpi.toFixed(1)}% is below the 2 to 3% target`:`inflation at ${e.cpi.toFixed(1)}% is inside the 2 to 3% target`,o=e.gapEst>.5?"the economy is running above capacity":e.gapEst<-.5?`there is spare capacity, with unemployment at ${e.unemployment.toFixed(1)}%`:"the economy is close to capacity",l=i.lookedThrough>.05?" The Board is looking through a temporary supply shock to prices.":"",a=e.fsi>45?" Financial stress is also weighing on the decision.":"",c;s>0?c=`${n} lifts the cash rate ${s} basis points to ${wc(i.rate)}`:s<0?c=`${n} cuts the cash rate ${-s} basis points to ${wc(i.rate)}`:c=`${n} holds the cash rate at ${wc(i.rate)}`;let h=`${r[0].toUpperCase()}${r.slice(1)} and ${o}.${l}${a}`;return{headline:c,why:h}}var Ac=(i,e,t)=>Math.max(e,Math.min(t,i)),Es={stimulus:1,repairDebt:55,repairDeficit:-3,emergencyFall:-.8,emergencyGap:6,repairGapFloor:-.8};function A0(i,e,t,n=Es){return i.gdpQ<n.emergencyFall&&e-t>n.emergencyGap}function R0(i,e,t,n=Es){let s=.006*n.stimulus;return{pa:e+s,ta:t+s,text:`Emergency stimulus: real GDP fell ${Math.abs(i.gdpQ).toFixed(1)}% in the quarter. The government announces about $${Math.round(2*s*i.potentialGDP)}bn a year of extra spending and payments.`}}function C0(i,e,t,n,s=Es){let r=i.outputGap,o=i.debtGDP,l=i.budgetGDP,a=[];if(r<-1.5||i.cyclical>1){let c=Ac(-r*.0015,.001,.006)*s.stimulus;e+=c,t+=c/2,a.push(`spare capacity (output gap ${r.toFixed(1)}%) justifies support for demand`)}else r>1||i.cpi>4?(e=Math.min(e,0)-.003,t=Math.min(t,0)-.001,a.push(`with the economy running hot (output gap ${r.toFixed(1)}%, inflation ${i.cpi.toFixed(1)}%) stimulus is withdrawn and the budget tightened to support the Reserve Bank`)):r>.5&&e+t>5e-4?(e*=.5,t*=.5,a.push("the economy is near capacity, so temporary stimulus is withdrawn")):(o>s.repairDebt||l<s.repairDeficit)&&r>s.repairGapFloor?(e-=.002,t-=.001,a.push(`debt of ${o.toFixed(0)}% of GDP and a deficit of ${Math.abs(Math.min(0,l)).toFixed(1)}% call for gradual repair`)):l>1.5&&o<30?(t+=.002,a.push("a comfortable surplus funds modest increases in payments")):a.push("settings are broadly appropriate, so the budget is largely unchanged");return{pa:e,ta:t,text:`Budget ${n}\u2013${String((n+1)%100).padStart(2,"0")}: ${a.join("; ")}.`}}function Nc(i,e){return{purchasesAdj:+Ac(i,-.03,.04).toFixed(5),transfersAdj:+Ac(e,-.02,.03).toFixed(5)}}var qi={cautious:{label:"Cautious",tune:{...Es,stimulus:.6,repairDebt:45,repairDeficit:-2},note:"smaller packages, starts repairing the budget sooner"},balanced:{label:"Balanced",tune:{...Es},note:"Commonwealth's autonomous government"},bigSpender:{label:"Big spender",tune:{...Es,stimulus:1.4,repairDebt:70,repairDeficit:-4.5},note:"larger packages, tolerates more debt"}},I0=24,P0={repairGapFloor:-1.5};function D0(){return{lastEmergencyT:-99,decisions:[],packages:[]}}var ud=(i,e)=>({...(qi[i]||qi.balanced).tune,...e?P0:{}});function L0(i,e,t,n,s=!1){let r=C0(i,e.purchasesAdj||0,e.transfersAdj||0,t,ud(n,s));return{changes:Nc(r.pa,r.ta),text:r.text}}function N0(i,e,t,n,s,r=!1,o=0){let l=ud(s,r);if(!A0(e,n,i.lastEmergencyT,l))return null;i.lastEmergencyT=n;let a=t.purchasesAdj||0,c=t.transfersAdj||0,h=R0(e,a,c,l),u=Nc(h.pa,h.ta);return r&&(i.packages=[...i.packages||[],{pa:u.purchasesAdj-a,ta:u.transfersAdj-c,untilM:o+I0}]),{changes:u,text:h.text}}function F0(i,e,t){let n=(i.packages||[]).filter(o=>t>=o.untilM);if(!n.length)return null;i.packages=i.packages.filter(o=>t<o.untilM);let s=e.purchasesAdj||0,r=e.transfersAdj||0;for(let o of n)s-=o.pa,r-=o.ta;return{changes:Nc(s,r),text:"Emergency stimulus ends: the temporary spending and payments announced two years ago expire as planned."}}var $u="ozbot-economy",qu=1,Na=(i,e,t)=>Math.max(e,Math.min(t,i)),Ce=(i,e=2)=>typeof i=="number"&&Number.isFinite(i)?Math.round(i*10**e)/10**e:i,k0={spreadMortgage:1.9},U0={real2026:{label:"Real start: Australia at the end of 2026",start:{year:2027,month:1},init:{inflation:3.9,unemployment:4.8,cash:4.85,debtGDP:34},params:{e0:.665}},steady:{label:"Steady state: the engine's textbook starting point",start:{year:2027,month:1},init:{},params:{}}},Ku=["cpi","underlying","inflationExpectations","wageGrowth","realWageGrowth","gdpGrowth","outputGap","unemployment","naturalRate","participation","budgetGDP","debtGDP","netDebtGDP","revenueGDP","spendingGDP","currentAccountGDP","creditGrowth","fsi","bondYield","energyInflation","rentInflation","dwellingPriceYoY","householdDebtIncome","approval","riskAppetite","worldRate","worldGrowth","capitalRatio","arrears","popGrowth"],Zu=["aud","twi","termsOfTrade","dwellingPrices","constructionCosts","energyPrice","commodityPrices","approvals","rents","nominalGDP","realGDP","pop"],Ju=["commodityPrice","commodityDemand","worldDemand","servicesX","energy","confC","confB"],B0=["gspGrowth","u","popGrowth"],O0=["dwellingPrice","pop","medianPrice"],z0=["growth","utilisation"],bs=(i,e,t,n)=>{if(t>=2||i===void 0||i===null)return e;let s=1/(3-t);return n&&i>0&&e>0?i*Math.pow(e/i,s):i+(e-i)*s};function Yi(i,e){for(let[t,n]of Object.entries(e||{}))n&&typeof n=="object"&&!Array.isArray(n)?i[t]=Yi(i[t]&&typeof i[t]=="object"?i[t]:{},n):i[t]=n;return i}var Fc=class Fa{constructor(e={}){let t=U0[e.preset||"real2026"];if(!t)throw new Error("Unknown start preset: "+e.preset);let n=e.start||t.start;if(!y0(n))throw new Error("A game must start in January, April, July or October.");this.opts={seed:(e.seed??20270101)>>>0,preset:e.preset||"real2026",start:{year:n.year,month:n.month},init:{...t.init,...e.init||{}},params:{...k0,...t.params,...e.params||{}},driftFix:e.driftFix!==!1,engineEvents:!!e.engineEvents,noise:e.noise??1},this.sim=new Sr(Fa.engineScenario(this.opts));let s=this.sim.state;this.ms={m:-1,seats:{rba:"auto",treasurer:"auto",...e.seats||{}},rbaStance:e.rbaStance||"balanced",treasurerStyle:e.treasurerStyle||"balanced",cash:s.cash,cashPath:[],pendingCash:null,fiscal:{},pendingBudget:null,programs:[],rba:E0(),treasurer:D0(),weather:M0(),basket:v0(),shocks:[],reports:{},lastReports:{},fbAcc:{},feedback:null,shown:null,shownEnv:null,shownStates:null,shownIndustries:null,spreads:null,view:null,awardWageStep:null,derived:null,targetNote:null,news:[],seenNews:{},engineNewsN:this.sim.news.length,history:[]},this._seedShown()}static engineScenario(e){return{id:"ozbot",title:"OzBot shared economy",profile:"commonwealth",profileOverrides:{randomEvents:!!e.engineEvents,subgameFeedback:!0,noise:e.noise??1},seed:e.seed,start:x0(e.start),init:e.init,params:e.params,policy:{rbaMode:"player"}}}get calendar(){return wr(Math.max(0,this.ms.m),this.opts.start)}get nextCalendar(){return wr(this.ms.m+1,this.opts.start)}get month(){return this.ms.m}_seedShown(){let e=this.sim.state,t=this.ms,n=this.sim.exo.get(e.t);t.shown={};for(let s of[...Ku,...Zu])typeof e.ind[s]=="number"&&(t.shown[s]=e.ind[s]);t.shownEnv={};for(let s of Ju)t.shownEnv[s]=n[s];t.shownStates={},t.shownIndustries={},this._regionsInto(e,2),t.spreads={mortgage:e.mortgage-e.cash,business:e.businessRate-e.cash,deposit:(e.depositRate??e.cash-.6)-e.cash},t.view=this._viewOf(e,n),Vu(t.basket,-1,this.opts.seed,n.commodityPrice,n.energy),this._derive()}_viewOf(e,t){return{cpi:e.ind.cpi,piE:e.piE,gapEst:e.gapEst??e.gap,gap:e.gap,fsi:e.fsi||0,moneyGrowth:e.ind.moneyGrowth,ngdpGap:e.ngdpGap??0,unemployment:e.ind.unemployment,worldRate:t.worldRate,gdpGrowth:e.ind.gdpGrowth,t:e.t}}_regionsInto(e,t){let n=this.ms,s=e.regions;if(s){for(let[r,o]of Object.entries(s.states)){let l=n.shownStates[r]=n.shownStates[r]||{};for(let a of B0)l[a]=bs(l[a],o[a],t,!1);for(let a of O0)l[a]=bs(l[a],o[a],t,!0);l.gspShare=o.gspShare,l.shock=o.shock}for(let[r,o]of Object.entries(s.industries)){let l=n.shownIndustries[r]=n.shownIndustries[r]||{};for(let a of z0)l[a]=bs(l[a],o[a],t,!1);l.share=o.share,l.shock=o.shock}}}setSeat(e,t){if(!["rba","treasurer"].includes(e)||!["auto","player"].includes(t))throw new Error("setSeat(seat, mode): seat is rba or treasurer; mode is auto or player");this.ms.seats[e]=t,e==="rba"&&t==="auto"&&(this.ms.pendingCash=null)}setRbaStance(e){if(!ii[e])throw new Error("Unknown stance: "+e);this.ms.rbaStance=e}setTreasurerStyle(e){if(!qi[e])throw new Error("Unknown style: "+e);this.ms.treasurerStyle=e}setCashRate(e){if(this.ms.seats.rba!=="player")throw new Error('The RBA seat is on autopilot. Call setSeat("rba", "player") first.');let t=Na(Math.round(e*100)/100,this.sim.p.elb,18);return this.ms.pendingCash=t,{rate:t,appliesIn:_c(this.ms.m,this.opts.start)}}rbaAdvice(){let e=this.ms,t=Yu(this.sim,e.rba,e.view,{stance:e.rbaStance,driftFix:this.opts.driftFix,lookThrough:this._lookThrough(e.m+1),cashNow:e.cash});return{rate:t.rate,change:Ce(t.change),neutral:Ce(t.neutral),meetingIn:_c(e.m,this.opts.start),...Sc(t,e.view,e.cash,"Staff advice: the Reserve Bank")}}setFiscal(e,{effective:t="now",note:n=null}={}){if(this.ms.seats.treasurer!=="player")throw new Error('The Treasurer seat is on autopilot. Call setSeat("treasurer", "player") first.');let s=this.sim.policy;for(let r of Object.keys(e)){if(!(r in s))throw new Error("Unknown policy setting: "+r);if(["cashRate","rbaMode","regime","qe","forwardGuidance"].includes(r))throw new Error(r+" belongs to the Reserve Bank, not the Treasurer")}return t==="budget"?this.ms.pendingBudget=Yi(this.ms.pendingBudget||{},structuredClone(e)):Yi(this.ms.fiscal,structuredClone(e)),n&&this._news({kind:"treasury",source:"Canberra",headline:n,why:t==="budget"?"Announced for the Budget. It takes effect on 1 July.":"Takes effect this month."},this.ms.m+1),{effective:t}}setProgram(e,t=!0){let n=new Set(this.ms.programs);t?n.add(e):n.delete(e),this.ms.programs=[...n].sort()}injectShock(e){let t=this.ms,n=this.nextCalendar,s=e.custom||Ba[e.id];if(!s)throw new Error('Unknown shock "'+e.id+'": give an engine event id or a custom definition');let r=Math.max(1,Math.round(e.months??(e.custom?6:(s.dur[0]+s.dur[1])/2*3))),o=e.mag??1,l={t:n.t,id:e.id,mag:o,dur:Math.max(1,Math.round(r/3)),w0:(3-n.k)/3};e.custom&&(l.custom=structuredClone(e.custom)),this.sim.injectEvent(l);let a=e.title||s.title||e.id,c={id:e.id,title:a,region:e.region||"national",severity:e.severity||(o>1.2?"severe":o>.7?"major":"minor"),startM:n.m,months:r,mag:o,supply:!!e.supply,cost:(s.effects?.cost||0)*o};t.shocks.push(c),t.seenNews[l.t+":"+e.id]=1;let h=e.headline||(s.headline?s.headline[(this.opts.seed+n.m)%s.headline.length]:a);return this._news({kind:"shock",source:"world",id:e.id,region:c.region,headline:h,why:e.why||s.teach||s.body||"",major:c.severity!=="minor"},n.m),c}commodityShock(e,t,n){_0(this.ms.basket,e,t,this.ms.m+1,n)}_lookThrough(e){let t=0;for(let n of this.ms.shocks)n.supply&&e>=n.startM&&e<n.startM+n.months+3&&(t+=Math.max(0,n.cost)*.25);return t}submitReport(e,t={}){if(!qt[e])throw new Error("Unknown site: "+e);let n=t.activity??0;if(typeof n!="number"||!Number.isFinite(n))throw new Error("report.activity must be a number");this.ms.reports[e]={...structuredClone(t),activity:Na(n,-1,1)}}_collectReports(e){let t=this.ms;e.k===0&&(t.fbAcc={});for(let s of bc){let r=t.reports[s];t.fbAcc[s]=(t.fbAcc[s]||0)+(r?r.activity:0),r&&(t.lastReports[s]={...r,m:e.m},r.headline&&this._news({kind:"subgame",source:qt[s].town,site:s,region:qt[s].state,headline:String(r.headline),why:""},e.m))}t.reports={};let n={X:0,Idw:0,C:0,supplyLoss:0};for(let s of bc)n[qt[s].feedback.channel]+=qt[s].feedback.weight*t.fbAcc[s]/3;return t.feedback=n,n}advanceMonth(){let e=this.ms,t=this.sim,n=e.m+1,s=wr(n,this.opts.start);w0(e.weather,n,this.opts.seed,s),e.shocks=e.shocks.filter(d=>n<d.startM+d.months+6);let r=t.state.ind;if(s.flags.wageReview&&(e.awardWageStep=Ce(Na(r.cpi+.5-.5*Math.max(0,r.unemployment-r.naturalRate),1.5,7)*4,0)/4,this._news({kind:"calendar",source:"Fair Work Commission",headline:`Annual wage review: award wages rise ${e.awardWageStep.toFixed(2)}% from 1 July`,why:`Inflation was ${r.cpi.toFixed(1)}% and unemployment ${r.unemployment.toFixed(1)}% when the Commission decided.`},n)),s.month===7&&e.pendingBudget&&(Yi(e.fiscal,e.pendingBudget),e.pendingBudget=null,this._news({kind:"treasury",source:"Canberra",headline:`Budget ${s.financialYear} measures take effect`,why:"The new financial year starts on 1 July."},n)),e.seats.treasurer==="auto"){let d={purchasesAdj:t.policy.purchasesAdj,transfersAdj:t.policy.transfersAdj,...e.fiscal},f=F0(e.treasurer,d,n);if(f&&(Yi(e.fiscal,f.changes),Object.assign(d,f.changes),this._news({kind:"treasury",source:"Canberra",headline:f.text,why:"Emergency packages are temporary, so they do not add to the deficit for ever."},n)),s.flags.budget){let p=L0(r,d,s.year,e.treasurerStyle,this.opts.driftFix);e.pendingBudget=Yi(e.pendingBudget||{},p.changes),e.treasurer.decisions=[...e.treasurer.decisions.slice(-39),{m:n,text:p.text}],this._news({kind:"treasury",source:"Canberra",headline:p.text,why:"The Treasurer (autopilot) reads the latest published quarter. Measures start on 1 July.",major:!0},n)}else if(s.k===0&&n>0){let p=N0(e.treasurer,r,d,t.state.t,e.treasurerStyle,this.opts.driftFix,n);p&&(Yi(e.fiscal,p.changes),e.treasurer.decisions=[...e.treasurer.decisions.slice(-39),{m:n,text:p.text}],this._news({kind:"treasury",source:"Canberra",headline:p.text,why:"Emergency packages start straight away.",major:!0},n))}}s.flags.rbaMeeting&&this._rbaMeeting(s),s.k===0&&(e.cashPath=[]),e.cashPath.push(e.cash);let o=this._collectReports(s),l=(e.cashPath.reduce((d,f)=>d+f,0)+e.cash*(3-e.cashPath.length))/3;t.stage({...structuredClone(e.fiscal),rbaMode:"player",cashRate:+l.toFixed(6)}),t.setFeedback(o.X||o.Idw||o.C||o.supplyLoss?o:null);let a;s.k<2?(a=t.clone(),a.step()):(t.step(),a=t);let c=a.state,h=a.ctx.env,u={gdpGrowth:e.targetNote?.gdpGrowth,cpi:e.targetNote?.cpi};for(let d of Ku)typeof c.ind[d]=="number"&&(e.shown[d]=bs(e.shown[d],c.ind[d],s.k,!1));for(let d of Zu)typeof c.ind[d]=="number"&&(e.shown[d]=bs(e.shown[d],c.ind[d],s.k,!0));for(let d of Ju)e.shownEnv[d]=bs(e.shownEnv[d],h[d],s.k,!0);if(this._regionsInto(c,s.k),e.spreads={mortgage:c.mortgage-c.cash,business:c.businessRate-c.cash,deposit:(c.depositRate??c.cash-.6)-c.cash},e.view=this._viewOf(c,h),s.k>0&&u.gdpGrowth!==void 0){let d=c.ind.gdpGrowth-u.gdpGrowth,f=c.ind.cpi-u.cpi;(Math.abs(d)>.3||Math.abs(f)>.3)&&this._news({kind:"revision",source:"Bureau of Statistics",headline:`Forecasts for the ${s.quarter.replace("Q"," Q")} quarter revised: growth ${d>=0?"up":"down"} ${Math.abs(d).toFixed(1)} points, inflation ${f>=0?"up":"down"} ${Math.abs(f).toFixed(1)}`,why:"New decisions and events this month changed the outlook for the quarter."},n)}return e.targetNote=s.k<2?{gdpGrowth:c.ind.gdpGrowth,cpi:c.ind.cpi}:null,Vu(e.basket,n,this.opts.seed,e.shownEnv.commodityPrice,e.shownEnv.energy),this._derive(),this._engineNews(a,s),s.k===2&&(e.engineNewsN=t.news.length),e.m=n,e.history.push(this._historyRow(s)),this.snapshot()}run(e,t){let n=null;for(let s=0;s<e;s++)n=this.advanceMonth(),t?.(n,this);return n}_rbaMeeting(e){let t=this.ms,n=t.cash,s=Yu(this.sim,t.rba,t.view,{stance:t.rbaStance,driftFix:this.opts.driftFix,lookThrough:this._lookThrough(e.m),cashNow:n}),r=n,o;t.seats.rba==="auto"?(r=s.rate,o=Sc(s,t.view,n).why):(t.pendingCash!==null&&(r=t.pendingCash),t.pendingCash=null,o=`The Governor's call. ${s.rate>r+.01?`Staff had recommended ${s.rate.toFixed(2)}%, a higher rate.`:s.rate<r-.01?`Staff had recommended ${s.rate.toFixed(2)}%, a lower rate.`:"The decision matched the staff recommendation."}`),this.opts.driftFix&&T0(t.rba,s.miss);let l=Sc({...s,rate:r},t.view,n);t.cash=r,Math.abs(r-n)>1e-9&&(t.rba.lastChangeM=e.m),t.rba.decisions=[...t.rba.decisions.slice(-47),{m:e.m,date:e.date,from:n,to:r,advice:s.rate,by:t.seats.rba}],this._news({kind:"rba",source:"Reserve Bank",headline:l.headline,why:o,major:Math.abs(r-n)>1e-9,from:n,to:r},e.m)}_derive(){let e=this.ms,t=e.shown,n=e.shownEnv,s=this.sim.p,r=e.cash+e.spreads.mortgage,o=e.cash+e.spreads.business,l=e.history.length>=12?e.history[e.history.length-12].mortgageRate:r,a=e.basket.index||{},c=((a.wheat??100)+(a.beef??100)+(a.lamb??100))/3;e.derived={mortgageRate:r,businessRate:o,depositRate:Math.max(0,e.cash+e.spreads.deposit),farmRate:o+.6,devFinanceRate:o+2,realCash:e.cash-t.inflationExpectations,consumerConfidence:100+400*(n.confC-1)-3*(t.unemployment-t.naturalRate)-4*Math.max(0,t.cpi-3)-2*(r-l),businessConfidence:250*(n.confB-1)+5*t.outputGap-2*(e.cash-t.inflationExpectations-s.rNeutralCash),fuelPrice:190*(.45+.55*n.energy*(s.e0/t.aud)),cpiFood:.02*(c-100),globalDemand:{china:100*n.commodityDemand,world:100*n.worldDemand,services:100*n.servicesX}}}_engineNews(e,t){let n=this.ms;for(let s of e.news.slice(n.engineNewsN)){let r=s.t+":"+s.id;n.seenNews[r]||(n.seenNews[r]=1,!(s.kind==="endogenous"&&s.t===1)&&this._news({kind:s.kind==="event"?"shock":"economy",source:s.kind==="event"?"world":"economy",id:s.id,headline:s.headline,why:s.teach||s.body||"",major:!!s.major},t.m))}}_news(e,t){let n=wr(Math.max(0,t),this.opts.start);this.ms.news.push({m:n.m,date:n.date,...e}),this.ms.news.length>600&&this.ms.news.splice(0,this.ms.news.length-600)}newsSince(e=this.ms.m){return this.ms.news.filter(t=>t.m>=e)}_historyRow(e){let t=this.ms.shown,n=this.ms.derived;return{m:e.m,date:e.date,cash:this.ms.cash,mortgageRate:Ce(n.mortgageRate),cpi:Ce(t.cpi),unemployment:Ce(t.unemployment),gdpGrowth:Ce(t.gdpGrowth),outputGap:Ce(t.outputGap),wageGrowth:Ce(t.wageGrowth),aud:Ce(t.aud,4),budgetGDP:Ce(t.budgetGDP),debtGDP:Ce(t.debtGDP,1),dwellingPrices:Ce(t.dwellingPrices,1),consumerConfidence:Ce(n.consumerConfidence,1),ironOre:Ce(this.ms.basket.index.ironOre,1)}}get history(){return this.ms.history}_national(){let e=this.ms.shown,t=this.ms.derived;return{cash:Ce(this.ms.cash),mortgageRate:Ce(t.mortgageRate),businessRate:Ce(t.businessRate),depositRate:Ce(t.depositRate),farmRate:Ce(t.farmRate),devFinanceRate:Ce(t.devFinanceRate),bondYield:Ce(e.bondYield),realCash:Ce(t.realCash),cpi:Ce(e.cpi),underlying:Ce(e.underlying),cpiFood:Ce(t.cpiFood),cpiEnergy:Ce(e.energyInflation),inflationExpectations:Ce(e.inflationExpectations),wageGrowth:Ce(e.wageGrowth),gdpGrowth:Ce(e.gdpGrowth),outputGap:Ce(e.outputGap),unemployment:Ce(e.unemployment),naturalRate:Ce(e.naturalRate),aud:Ce(e.aud,4),twi:Ce(e.twi,1),termsOfTrade:Ce(e.termsOfTrade,1),consumerConfidence:Ce(t.consumerConfidence,0),businessConfidence:Ce(t.businessConfidence,0),approval:Ce(e.approval,1),dwellingPrices:Ce(e.dwellingPrices,1),dwellingPriceYoY:Ce(e.dwellingPriceYoY,1),constructionCosts:Ce(e.constructionCosts,1),approvals:Ce(e.approvals,1),creditGrowth:Ce(e.creditGrowth,1),fsi:Ce(e.fsi,1),householdDebtIncome:Ce(e.householdDebtIncome,0),fuelPrice:Ce(t.fuelPrice,0),energyPrice:Ce(e.energyPrice,1)}}_shocksView(e){let t=this.ms.m;return this.ms.shocks.filter(n=>!e||n.region==="national"||n.region===e||n.region===qt[e]?.state).map(n=>({id:n.id,title:n.title,region:n.region,severity:n.severity,stage:t<n.startM?"warning":t<n.startM+n.months?"active":"recovery"}))}_siteExtras(e){let t=this.ms,n=this.calendar,s=t.shown,r=t.shownEnv,o=t.shownStates[e.state]||{},l=t.weather.zones[e.weatherZone],a=n.month,c=1;e.kind==="hospitality"&&(c=[1.6,1.2,1,1.05,.75,.65,.7,.7,.85,.95,1.05,1.5][a-1]),e.kind==="developer"&&(c=[.9,.75,.7,.75,.7,1.1,1.7,1.75,1.25,.8,.7,.85][a-1]*(a>=6&&a<=9?.55+.45*Math.min(1,l.snowDepth/.8):1));let h=1+1.5*(r.confC-1)-.012*(s.unemployment-s.naturalRate),u=this._shocksView(e.id).some(d=>d.stage==="active"&&d.region!=="national");return{tourism:{domestic:Ce(100*c*h*(u?.7:1),0),inbound:Ce(100*Math.sqrt(c)*r.servicesX*r.worldDemand*Math.pow(this.sim.p.e0/s.aud,.6),0)},labourSupply:Ce(Na(100+4*((o.u??s.unemployment)-s.naturalRate),85,115),0),localConfidence:Ce(t.derived.consumerConfidence+4*((o.gspGrowth??s.gdpGrowth)-s.gdpGrowth)-5*((o.u??s.unemployment)-s.unemployment)-(u?12:0),0)}}snapshot(e){let t=this.ms,n=this.calendar,s=t.shown,r=this.sim.effectivePolicy,o={date:n.date,quarter:n.quarter,monthInQuarter:n.k,season:n.season,financialYear:n.financialYear,month:t.m,provisional:t.m<0?!1:n.k<2,national:this._national()},l={};for(let p of[...ws,"oil"])l[p]=Ce(t.basket.index[p],1);let a={programs:t.programs.slice(),companyTax:Ce(r.companyTax*100,1),gst:Ce(r.gst*100,1),alcoholExcise:Ce(r.excise??1,2),purchasesAdj:r.purchasesAdj,transfersAdj:r.transfersAdj},c=this.newsSince(t.m).map(p=>p.headline);if(e){let p=qt[e];if(!p)throw new Error("Unknown site: "+e);let y=t.shownStates[p.state]||{},g={};for(let v of p.commodities)g[v]=l[v];let m={awardWageStep:t.awardWageStep,wageGrowth:Ce(s.wageGrowth),constructionCosts:Ce(s.constructionCosts,1),energyPrice:Ce(s.energyPrice,1),fuelPrice:Ce(t.derived.fuelPrice,0),financeRate:Ce(t.derived[p.rateKey]??t.derived.businessRate)};return p.basin&&(m.waterAllocation={[p.basin]:Ce(t.weather.waterAllocation[p.basin],0)}),{...o,site:{id:p.id,title:p.title,town:p.town,state:p.state},region:{state:p.state,gsp:Ce(y.gspGrowth,1),unemployment:Ce(y.u,1),dwellingPrice:Ce(y.dwellingPrice,1),weather:Mc(t.weather,p.weatherZone),enso:t.weather.enso,iod:t.weather.iod,...this._siteExtras(p)},commodity:g,costs:m,policy:a,shocks:this._shocksView(e),headlines:c}}let h={};for(let[p,y]of Object.entries(t.shownStates))h[p]={gsp:Ce(y.gspGrowth,1),gspShare:Ce(y.gspShare,1),unemployment:Ce(y.u,1),dwellingPrice:Ce(y.dwellingPrice,1),medianPrice:Ce(y.medianPrice,0),pop:Ce(y.pop,3),popGrowth:Ce(y.popGrowth,1),weather:Mc(t.weather,b0[p])};let u={};for(let[p,y]of Object.entries(t.shownIndustries))u[p]={growth:Ce(y.growth,1),share:Ce(y.share,1),utilisation:Ce(y.utilisation,1)};let d={};for(let p of Lc)d[p]=Mc(t.weather,p);let f=this.nextCalendar;return{...o,calendar:{...n.flags,monthName:n.monthName,year:n.year,rbaMeetingIn:_c(t.m,this.opts.start),next:{date:f.date,...f.flags}},budget:{budgetGDP:Ce(s.budgetGDP),debtGDP:Ce(s.debtGDP,1),netDebtGDP:Ce(s.netDebtGDP,1),revenueGDP:Ce(s.revenueGDP,1),spendingGDP:Ce(s.spendingGDP,1),pendingBudget:t.pendingBudget?structuredClone(t.pendingBudget):null},external:{currentAccountGDP:Ce(s.currentAccountGDP),termsOfTrade:Ce(s.termsOfTrade,1),aud:Ce(s.aud,4),twi:Ce(s.twi,1)},world:{globalDemand:{china:Ce(t.derived.globalDemand.china,1),world:Ce(t.derived.globalDemand.world,1),services:Ce(t.derived.globalDemand.services,1)},worldRate:Ce(s.worldRate),riskAppetite:Ce(s.riskAppetite,1),commodityPrices:Ce(s.commodityPrices,1)},states:h,industries:u,commodity:l,weather:{enso:t.weather.enso,iod:t.weather.iod,zones:d,waterAllocation:{murray:Ce(t.weather.waterAllocation.murray,0)}},seats:{...t.seats,rbaStance:t.rbaStance,treasurerStyle:t.treasurerStyle,pendingCash:t.pendingCash},policy:a,costs:{awardWageStep:t.awardWageStep},sites:Object.fromEntries(bc.map(p=>[p,{title:qt[p].title,town:qt[p].town,state:qt[p].state,lastReport:t.lastReports[p]||null}])),shocks:this._shocksView(),headlines:c,news:this.newsSince(t.m)}}serialize(){return{format:$u,version:qu,opts:structuredClone(this.opts),ms:structuredClone(this.ms),engine:structuredClone(this.sim.serialize())}}static deserialize(e){if(!e||e.format!==$u)throw new Error("Not an OzBot economy save.");if(e.version>qu)throw new Error("This save was made by a newer version of OzBot.");let t=Object.create(Fa.prototype);return t.opts=structuredClone(e.opts),t.ms=structuredClone(e.ms),t.sim=Sr.deserialize(structuredClone(e.engine)),t}clone(){return Fa.deserialize(this.serialize())}};var Go="180";var Hd=0,bh=1,Vd=2;var Mh=1,Ho=2,Kn=3,hi=0,an=1,Zn=2,mi=0,ts=1,fa=2,wh=3,Sh=4,Wd=5,Ai=100,Xd=101,Yd=102,$d=103,qd=104,Kd=200,Zd=201,Jd=202,jd=203,fo=204,po=205,Qd=206,ef=207,tf=208,nf=209,sf=210,rf=211,af=212,of=213,lf=214,Vo=0,Wo=1,Xo=2,ns=3,Yo=4,$o=5,qo=6,Ko=7,Eh=0,cf=1,hf=2,gi=0,uf=1,df=2,ff=3,Zo=4,pf=5,mf=6,gf=7;var Th=300,ls=301,cs=302,Jo=303,jo=304,pa=306,mo=1e3,Yn=1001,go=1002,ln=1003,yf=1004;var ma=1005;var cn=1006,Qo=1007;var Li=1008;var zn=1009,Ah=1010,Rh=1011,nr=1012,el=1013,Ni=1014,Gn=1015,ir=1016,tl=1017,nl=1018,sr=1020,Ch=35902,Ih=35899,Ph=1021,Dh=1022,fn=1023,Hs=1026,rr=1027,il=1028,sl=1029,Lh=1030,rl=1031;var al=1033,ga=33776,ya=33777,xa=33778,va=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37808,ml=37809,gl=37810,yl=37811,xl=37812,vl=37813,_l=37814,bl=37815,Ml=37816,wl=37817,Sl=37818,El=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Il=36495,Pl=36283,Dl=36284,Ll=36285,Nl=36286;var kr=2300,yo=2301,uo=2302,oh=2400,lh=2401,ch=2402;var xf=3200,ar=3201;var Nh=0,vf=1,yi="",vn="srgb",is="srgb-linear",Ur="linear",wt="srgb";var Qi=7680;var hh=519,_f=512,bf=513,Mf=514,Fh=515,wf=516,Sf=517,Ef=518,Tf=519,uh=35044,Fl=35048;var kh="300 es",kn=2e3,Br=2001;var ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,Dr=Math.PI/180,Vs=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Uh(i,e){return(i%e+e)%e}function G0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function H0(i,e,t){return i!==e?(t-i)/(e-i):0}function Lr(i,e,t){return(1-t)*i+t*e}function V0(i,e,t,n){return Lr(i,e,1-Math.exp(-t*n))}function W0(i,e=1){return e-Math.abs(Uh(i,e*2)-e)}function X0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function q0(i,e){return i+Math.random()*(e-i)}function K0(i){return i*(.5-Math.random())}function Z0(i){i!==void 0&&(dd=i);let e=dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function J0(i){return i*Dr}function j0(i){return i*Vs}function Q0(i){return(i&i-1)===0&&i!==0}function eg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ng(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(l*h,a*u,a*d,l*c);break;case"YZY":i.set(a*d,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*d,l*h,l*c);break;case"XZX":i.set(l*h,a*p,a*f,l*c);break;case"YXY":i.set(a*f,l*h,a*p,l*c);break;case"ZYZ":i.set(a*p,a*f,l*h,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Je={DEG2RAD:Dr,RAD2DEG:Vs,generateUUID:hs,clamp:ot,euclideanModulo:Uh,mapLinear:G0,inverseLerp:H0,lerp:Lr,damp:V0,pingpong:W0,smoothstep:X0,smootherstep:Y0,randInt:$0,randFloat:q0,randFloatSpread:K0,seededRandom:Z0,degToRad:J0,radToDeg:j0,isPowerOfTwo:Q0,ceilPowerOfTwo:eg,floorPowerOfTwo:tg,setQuaternionFromProperEuler:ng,normalize:nn,denormalize:zs},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(l===0){e[t+0]=a,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(l===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=y;return}if(u!==y||a!==d||c!==f||h!==p){let g=1-l,m=a*d+c*f+h*p+u*y,v=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let T=Math.sqrt(b),A=Math.atan2(T,m*v);g=Math.sin(g*A)/T,l=Math.sin(l*A)/T}let _=l*v;if(a=a*g+d*_,c=c*g+f*_,h=h*g+p*_,u=u*g+y*_,g===1-l){let T=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=T,c*=T,h*=T,u*=T}}e[t]=a,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=l*p+h*u+a*f-c*d,e[t+1]=a*p+h*d+c*u-l*f,e[t+2]=c*p+h*f+l*d-a*u,e[t+3]=h*p-l*u-a*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),d=a(n/2),f=a(s/2),p=a(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-a)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(a+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,h=t._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,l=o*e._w+n*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let a=1-l*l;if(a<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,l),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),h=2*(l*t-r*s),u=2*(r*n-o*t);return this.x=t+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new O,fd=new hn,nt=class i{constructor(e,t,n,s,r,o,l,a,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],v=s[1],b=s[4],_=s[7],T=s[2],A=s[5],P=s[8];return r[0]=o*y+l*v+a*T,r[3]=o*g+l*b+a*A,r[6]=o*m+l*_+a*P,r[1]=c*y+h*v+u*T,r[4]=c*g+h*b+u*A,r[7]=c*m+h*_+u*P,r[2]=d*y+f*v+p*T,r[5]=d*g+f*b+p*A,r[8]=d*m+f*_+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8];return t*o*h-t*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],u=h*o-l*c,d=l*a-h*r,f=c*r-o*a,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(l*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*a)*y,e[5]=(s*r-l*t)*y,e[6]=f*y,e[7]=(n*a-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new nt;function Bh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Af(){let i=Or("canvas");return i.style.display="block",i}var pd={};function Ws(i){i in pd||(pd[i]=!0,console.warn(i))}function Rf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var md=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:e,whitePoint:n,transfer:Ur,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var gt=ig();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Or("canvas")),As.width=e.width,As.height=e.height;let s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sg=0,Xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Bc(s[o].image)):r.push(Bc(s[o]))}else r=Bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rg=0,Oc=new O,un=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=cn,o=Li,l=fn,a=zn,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=hs(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mo:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mo:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Th;un.DEFAULT_ANISOTROPY=1;var Rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],h=a[4],u=a[8],d=a[1],f=a[5],p=a[9],y=a[2],g=a[6],m=a[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(f+1)/2,T=(m+1)/2,A=(h+d)/4,P=(u+y)/4,I=(p+g)/4;return b>_&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=P/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=I/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=P/r,s=I/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new un(s);this.textures=[];let o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zr=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Ha.subVectors(this.max,Er),Rs.subVectors(e.a,Er),Cs.subVectors(e.b,Er),Is.subVectors(e.c,Er),_i.subVectors(Cs,Rs),bi.subVectors(Is,Cs),Ki.subVectors(Rs,Is);let t=[0,-_i.z,_i.y,0,-bi.z,bi.y,0,-Ki.z,Ki.y,_i.z,0,-_i.x,bi.z,0,-bi.x,Ki.z,0,-Ki.x,-_i.y,_i.x,0,-bi.y,bi.x,0,-Ki.y,Ki.x,0];return!zc(t,Rs,Cs,Is,Ha)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,Rs,Cs,Is,Ha))?!1:(Va.crossVectors(_i,bi),t=[Va.x,Va.y,Va.z],zc(t,Rs,Cs,Is,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new O,new O,new O,new O,new O,new O,new O,new O],Ln=new O,Ga=new qn,Rs=new O,Cs=new O,Is=new O,_i=new O,bi=new O,Ki=new O,Er=new O,Ha=new O,Va=new O,Zi=new O;function zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zi.fromArray(i,r);let l=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),a=e.dot(Zi),c=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var ag=new qn,Tr=new O,Gc=new O,di=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ag.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Gc)),this.expandByPoint(Tr.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=new O,Hc=new O,Wa=new O,Mi=new O,Vc=new O,Xa=new O,Wc=new O,Ys=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hc.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(Hc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),l=Mi.dot(this.direction),a=-Mi.dot(Wa),c=Mi.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*a-l,d=o*l-a,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*l)+d*(o*u+d+2*a)+c}else d=r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;else d=-r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;else d<=-p?(u=Math.max(0,-(-o*r+l)),d=u>0?-r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+c):(u=Math.max(0,-(o*r+l)),d=u>0?r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hc).addScaledVector(Wa,d),f}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(e.min.z-d.z)*u,a=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,a=(e.min.z-d.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){Vc.subVectors(t,e),Xa.subVectors(n,e),Wc.crossVectors(Vc,Xa);let o=this.direction.dot(Wc),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Mi.subVectors(this.origin,e);let a=l*this.direction.dot(Xa.crossVectors(Mi,Xa));if(a<0)return null;let c=l*this.direction.dot(Vc.cross(Mi));if(c<0||a+c>o)return null;let h=-l*Mi.dot(Wc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,s,r,o,l,a,c,h,u,d,f,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,h,u,d,f,p,y,g)}set(e,t,n,s,r,o,l,a,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=a,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=l*h,y=l*u;t[0]=a*h,t[4]=-a*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-l*a,t[2]=y-d*c,t[6]=p+f*c,t[10]=o*a}else if(e.order==="YXZ"){let d=a*h,f=a*u,p=c*h,y=c*u;t[0]=d+y*l,t[4]=p*l-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-l,t[2]=f*l-p,t[6]=y+d*l,t[10]=o*a}else if(e.order==="ZXY"){let d=a*h,f=a*u,p=c*h,y=c*u;t[0]=d-y*l,t[4]=-o*u,t[8]=p+f*l,t[1]=f+p*l,t[5]=o*h,t[9]=y-d*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=l*h,y=l*u;t[0]=a*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=a*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,f=o*c,p=l*a,y=l*c;t[0]=a*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-l*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*a,f=o*c,p=l*a,y=l*c;t[0]=a*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=l*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(og,e,lg)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),wi.crossVectors(n,yn),wi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),wi.crossVectors(n,yn)),wi.normalize(),Ya.crossVectors(yn,wi),s[0]=wi.x,s[4]=Ya.x,s[8]=yn.x,s[1]=wi.y,s[5]=Ya.y,s[9]=yn.y,s[2]=wi.z,s[6]=Ya.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],v=n[3],b=n[7],_=n[11],T=n[15],A=s[0],P=s[4],I=s[8],S=s[12],x=s[1],E=s[5],R=s[9],L=s[13],U=s[2],B=s[6],G=s[10],V=s[14],H=s[3],te=s[7],oe=s[11],fe=s[15];return r[0]=o*A+l*x+a*U+c*H,r[4]=o*P+l*E+a*B+c*te,r[8]=o*I+l*R+a*G+c*oe,r[12]=o*S+l*L+a*V+c*fe,r[1]=h*A+u*x+d*U+f*H,r[5]=h*P+u*E+d*B+f*te,r[9]=h*I+u*R+d*G+f*oe,r[13]=h*S+u*L+d*V+f*fe,r[2]=p*A+y*x+g*U+m*H,r[6]=p*P+y*E+g*B+m*te,r[10]=p*I+y*R+g*G+m*oe,r[14]=p*S+y*L+g*V+m*fe,r[3]=v*A+b*x+_*U+T*H,r[7]=v*P+b*E+_*B+T*te,r[11]=v*I+b*R+_*G+T*oe,r[15]=v*S+b*L+_*V+T*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15];return p*(+r*a*u-s*c*u-r*l*d+n*c*d+s*l*f-n*a*f)+y*(+t*a*f-t*c*d+r*o*d-s*o*f+s*c*h-r*a*h)+g*(+t*c*u-t*l*f-r*o*u+n*o*f+r*l*h-n*c*h)+m*(-s*l*h-t*a*u+t*l*d+s*o*u-n*o*d+n*a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],v=u*g*c-y*d*c+y*a*f-l*g*f-u*a*m+l*d*m,b=p*d*c-h*g*c-p*a*f+o*g*f+h*a*m-o*d*m,_=h*y*c-p*u*c+p*l*f-o*y*f-h*l*m+o*u*m,T=p*u*a-h*y*a-p*l*d+o*y*d+h*l*g-o*u*g,A=t*v+n*b+s*_+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=v*P,e[1]=(y*d*r-u*g*r-y*s*f+n*g*f+u*s*m-n*d*m)*P,e[2]=(l*g*r-y*a*r+y*s*c-n*g*c-l*s*m+n*a*m)*P,e[3]=(u*a*r-l*d*r-u*s*c+n*d*c+l*s*f-n*a*f)*P,e[4]=b*P,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*P,e[6]=(p*a*r-o*g*r-p*s*c+t*g*c+o*s*m-t*a*m)*P,e[7]=(o*d*r-h*a*r+h*s*c-t*d*c-o*s*f+t*a*f)*P,e[8]=_*P,e[9]=(p*u*r-h*y*r-p*n*f+t*y*f+h*n*m-t*u*m)*P,e[10]=(o*y*r-p*l*r+p*n*c-t*y*c-o*n*m+t*l*m)*P,e[11]=(h*l*r-o*u*r-h*n*c+t*u*c+o*n*f-t*l*f)*P,e[12]=T*P,e[13]=(h*y*s-p*u*s+p*n*d-t*y*d-h*n*g+t*u*g)*P,e[14]=(p*l*s-o*y*s-p*n*a+t*y*a+o*n*g-t*l*g)*P,e[15]=(o*u*s-h*l*s+h*n*a-t*u*a-o*n*d+t*l*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,h=o+o,u=l+l,d=r*c,f=r*h,p=r*u,y=o*h,g=o*u,m=l*u,v=a*c,b=a*h,_=a*u,T=n.x,A=n.y,P=n.z;return s[0]=(1-(y+m))*T,s[1]=(f+_)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+m))*A,s[6]=(g+v)*A,s[7]=0,s[8]=(p+b)*P,s[9]=(g-v)*P,s[10]=(1-(d+y))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),l=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let c=1/r,h=1/o,u=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,o,l=kn,a=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(a)p=r/(o-r),y=o*r/(o-r);else if(l===kn)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===Br)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=kn,a=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(a)p=1/(o-r),y=o/(o-r);else if(l===kn)p=-2/(o-r),y=-(o+r)/(o-r);else if(l===Br)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new O,Nn=new _t,og=new O(0,0,0),lg=new O(1,1,1),wi=new O,Ya=new O,yn=new O,yd=new _t,xd=new hn,Un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xd.setFromEuler(this),this.setFromQuaternion(xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cg=0,vd=new O,Ds=new hn,ai=new _t,$a=new O,Ar=new O,hg=new O,ug=new hn,_d=new O(1,0,0),bd=new O(0,1,0),Md=new O(0,0,1),wd={type:"added"},dg={type:"removed"},Ls={type:"childadded",child:null},Xc={type:"childremoved",child:null},Yt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Un,n=new hn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new nt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(_d,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(Md,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_d,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(Md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ar,$a,this.up):ai.lookAt($a,Ar,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(ai),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dg),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(e.shapes,u)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Yt.DEFAULT_UP=new O(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new O,oi=new O,Yc=new O,li=new O,Ns=new O,Fs=new O,Sd=new O,$c=new O,qc=new O,Kc=new O,Zc=new Rt,Jc=new Rt,jc=new Rt,Ti=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),oi.subVectors(n,t),Yc.subVectors(e,t);let o=Fn.dot(Fn),l=Fn.dot(oi),a=Fn.dot(Yc),c=oi.dot(oi),h=oi.dot(Yc),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*a-l*h)*d,p=(o*h-l*a)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,li)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,li.x),a.addScaledVector(o,li.y),a.addScaledVector(l,li.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zc.setScalar(0),Jc.setScalar(0),jc.setScalar(0),Zc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector(Jc,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),oi.subVectors(e,t),Fn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Fn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;Ns.subVectors(s,n),Fs.subVectors(r,n),$c.subVectors(e,n);let a=Ns.dot($c),c=Fs.dot($c);if(a<=0&&c<=0)return t.copy(n);qc.subVectors(e,s);let h=Ns.dot(qc),u=Fs.dot(qc);if(h>=0&&u<=h)return t.copy(s);let d=a*u-h*c;if(d<=0&&a>=0&&h<=0)return o=a/(a-h),t.copy(n).addScaledVector(Ns,o);Kc.subVectors(e,r);let f=Ns.dot(Kc),p=Fs.dot(Kc);if(p>=0&&f<=p)return t.copy(r);let y=f*c-a*p;if(y<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(Fs,l);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Sd.subVectors(r,s),l=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Sd,l);let m=1/(g+y+d);return o=y*m,l=d*m,t.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},qa={h:0,s:0,l:0};function Qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Uh(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qc(o,r,e+1/3),this.g=Qc(o,r,e),this.b=Qc(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let n=Cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return gt.workingToColorSpace(Zt.copy(this),e),Math.round(ot(Zt.r*255,0,255))*65536+Math.round(ot(Zt.g*255,0,255))*256+Math.round(ot(Zt.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return e.h=a,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=vn){gt.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(qa);let n=Lr(Si.h,qa.h,t),s=Lr(Si.s,qa.s,t),r=Lr(Si.l,qa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new xe;xe.NAMES=Cf;var fg=0,fi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=ts,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=po,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fo&&(n.blendSrc=this.blendSrc),this.blendDst!==po&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bn=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new O,Ka=new be,pg=0,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uh&&(e.usage=this.usage),e}};var Gr=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hr=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},mg=0,Tn=new _t,eh=new Yt,ks=new O,xn=new qn,Rr=new qn,Ht=new O,Tt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bh(e)?Hr:Gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Rr.setFromBufferAttribute(l),this.morphTargetsRelative?(Ht.addVectors(xn.min,Rr.min),xn.expandByPoint(Ht),Ht.addVectors(xn.max,Rr.max),xn.expandByPoint(Ht)):(xn.expandByPoint(Rr.min),xn.expandByPoint(Rr.max))}xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ht.fromBufferAttribute(l,c),a&&(ks.fromBufferAttribute(e,c),Ht.add(ks)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),l=[],a=[];for(let I=0;I<n.count;I++)l[I]=new O,a[I]=new O;let c=new O,h=new O,u=new O,d=new be,f=new be,p=new be,y=new O,g=new O;function m(I,S,x){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(E),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(E),l[I].add(y),l[S].add(y),l[x].add(y),a[I].add(g),a[S].add(g),a[x].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,S=v.length;I<S;++I){let x=v[I],E=x.start,R=x.count;for(let L=E,U=E+R;L<U;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new O,_=new O,T=new O,A=new O;function P(I){T.fromBufferAttribute(s,I),A.copy(T);let S=l[I];b.copy(S),b.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(A,S);let E=_.dot(a[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,E)}for(let I=0,S=v.length;I<S;++I){let x=v[I],E=x.start,R=x.count;for(let L=E,U=E+R;L<U;L+=3)P(e.getX(L+0)),P(e.getX(L+1)),P(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,l=new O,a=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),l.add(h),a.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(l,a){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(a.length*h),f=0,p=0;for(let y=0,g=a.length;y<g;y++){l.isInterleavedBufferAttribute?f=a[y]*l.data.stride+l.offset:f=a[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new it(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);a.push(f)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[a]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new _t,Ji=new Ys,Za=new di,Td=new O,Ja=new O,ja=new O,Qa=new O,th=new O,eo=new O,Ad=new O,to=new O,St=class extends Yt{constructor(e=new Tt,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){eo.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],u=r[a];h!==0&&(th.fromBufferAttribute(u,e),o?eo.addScaledVector(th,h):eo.addScaledVector(th.sub(t),h))}t.add(eo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(Za.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Za,Td)===null||Ji.origin.distanceToSquared(Td)>(e.far-e.near)**2))&&(Ed.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,T=b;_<T;_+=3){let A=l.getX(_),P=l.getX(_+1),I=l.getX(_+2);s=no(this,m,e,n,c,h,u,A,P,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=l.getX(g),b=l.getX(g+1),_=l.getX(g+2);s=no(this,o,e,n,c,h,u,v,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,T=b;_<T;_+=3){let A=_,P=_+1,I=_+2;s=no(this,m,e,n,c,h,u,A,P,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=g,b=g+1,_=g+2;s=no(this,o,e,n,c,h,u,v,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function gg(i,e,t,n,s,r,o,l){let a;if(e.side===an?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===hi,l),a===null)return null;to.copy(l),to.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(to);return c<t.near||c>t.far?null:{distance:c,point:to.clone(),object:i}}function no(i,e,t,n,s,r,o,l,a,c){i.getVertexPosition(l,Ja),i.getVertexPosition(a,ja),i.getVertexPosition(c,Qa);let h=gg(i,e,t,n,Ja,ja,Qa,Ad);if(h){let u=new O;Ti.getBarycoord(Ad,Ja,ja,Qa,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,l,a,c,u,new be)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,l,a,c,u,new be)),o&&(h.normal=Ti.getInterpolatedAttribute(o,l,a,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new O,materialIndex:0};Ti.getNormal(Ja,ja,Qa,d.normal),h.face=d,h.barycoord=u}return h}var sn=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function p(y,g,m,v,b,_,T,A,P,I,S){let x=_/P,E=T/I,R=_/2,L=T/2,U=A/2,B=P+1,G=I+1,V=0,H=0,te=new O;for(let oe=0;oe<G;oe++){let fe=oe*E-L;for(let Ie=0;Ie<B;Ie++){let ze=Ie*x-R;te[y]=ze*v,te[g]=fe*b,te[m]=U,c.push(te.x,te.y,te.z),te[y]=0,te[g]=0,te[m]=A>0?1:-1,h.push(te.x,te.y,te.z),u.push(Ie/P),u.push(1-oe/I),V+=1}}for(let oe=0;oe<I;oe++)for(let fe=0;fe<P;fe++){let Ie=d+fe+B*oe,ze=d+fe+B*(oe+1),ye=d+(fe+1)+B*(oe+1),de=d+(fe+1)+B*oe;a.push(Ie,ze,de),a.push(ze,ye,de),H+=6}l.addGroup(f,H,S),f+=H,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function yg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var If={clone:us,merge:jt},xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Vr=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new O,Rd=new be,Cd=new be,Jt=class extends Vr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Rd,Cd),t.subVectors(Cd,Rd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Us=-90,Bs=1,bo=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Us,Bs,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Us,Bs,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Us,Bs,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Us,Bs,e,t);l.layers=this.layers,this.add(l);let a=new Jt(Us,Bs,e,t);a.layers=this.layers,this.add(a);let c=new Jt(Us,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,l),e.setRenderTarget(n,3,s),e.render(t,a),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wr=class extends un{constructor(e=[],t=ls,n,s,r,o,l,a,c,h){super(e,t,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mo=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new sn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:mi});r.uniforms.tEquirect.value=t;let o=new St(s,r),l=t.minFilter;return t.minFilter===Li&&(t.minFilter=cn),new bo(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ut=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Xr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ks=class extends un{constructor(e=null,t=1,n=1,s,r,o,l,a,c=ln,h=ln,u,d){super(null,o,l,a,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class extends it{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new _t,Id=new _t,io=[],Pd=new qn,bg=new _t,Cr=new St,Ir=new di,pi=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Pd.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Ir.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Id.multiplyMatrices(n,Os),Cr.matrixWorld=Id,Cr.raycast(e,io);for(let o=0,l=io.length;o<l;o++){let a=io[o];a.instanceId=r,a.object=this,t.push(a)}io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,il,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;r[a]=l,r.set(n,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nh=new O,Mg=new O,wg=new nt,An=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nh.subVectors(n,t).cross(Mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wg.getNormalMatrix(e),s=this.coplanarPoint(nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new di,Sg=new be(.5,.5),so=new O,Zs=class{constructor(e=new An,t=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],v=r[12],b=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,m-p,T-v).normalize(),s[1].setComponents(c+o,f+h,m+p,T+v).normalize(),s[2].setComponents(c+l,f+u,m+y,T+b).normalize(),s[3].setComponents(c-l,f-u,m-y,T-b).normalize(),n)s[4].setComponents(a,d,g,_).normalize(),s[5].setComponents(c-a,f-d,m-g,T-_).normalize();else if(s[4].setComponents(c-a,f-d,m-g,T-_).normalize(),t===kn)s[5].setComponents(c+a,f+d,m+g,T+_).normalize();else if(t===Br)s[5].setComponents(a,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=Sg.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(so.x=s.normal.x>0?e.max.x:e.min.x,so.y=s.normal.y>0?e.max.y:e.min.y,so.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wo=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dd=new _t,dh=new Ys,ro=new di,ao=new O,$r=class extends Yt{constructor(e=new Tt,t=new wo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,e.ray.intersectsSphere(ro)===!1)return;Dd.copy(s).invert(),dh.copy(e.ray).applyMatrix4(Dd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);ao.fromBufferAttribute(u,g),Ld(ao,g,a,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,y=f;p<y;p++)ao.fromBufferAttribute(u,p),Ld(ao,p,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ld(i,e,t,n,s,r,o){let l=dh.distanceSqToPoint(i);if(l<t){let a=new O;dh.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qr=class extends un{constructor(e,t,n=Ni,s,r,o,l=ln,a=ln,c,h=Hs,u=1){if(h!==Hs&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kr=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ct=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=n/2,m=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function v(){let _=new O,T=new O,A=0,P=(t-e)/n;for(let I=0;I<=r;I++){let S=[],x=I/r,E=x*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,U=L*a+l,B=Math.sin(U),G=Math.cos(U);T.x=E*B,T.y=-x*n+g,T.z=E*G,u.push(T.x,T.y,T.z),_.set(B,P,G).normalize(),d.push(_.x,_.y,_.z),f.push(L,1-x),S.push(p++)}y.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let x=y[S][I],E=y[S+1][I],R=y[S+1][I+1],L=y[S][I+1];(e>0||S!==0)&&(h.push(x,E,L),A+=3),(t>0||S!==r-1)&&(h.push(E,R,L),A+=3)}c.addGroup(m,A,0),m+=A}function b(_){let T=p,A=new be,P=new O,I=0,S=_===!0?e:t,x=_===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*x,0),d.push(0,x,0),f.push(.5,.5),p++;let E=p;for(let R=0;R<=s;R++){let U=R/s*a+l,B=Math.cos(U),G=Math.sin(U);P.x=S*G,P.y=g*x,P.z=S*B,u.push(P.x,P.y,P.z),d.push(0,x,0),A.x=B*.5+.5,A.y=G*.5*x+.5,f.push(A.x,A.y),p++}for(let R=0;R<s;R++){let L=T+R,U=E+R;_===!0?h.push(U,U+1,L):h.push(U+1,U,L),I+=3}c.addGroup(m,I,_===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bt=class i extends Ct{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zr=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let b=new O,_=new O,T=new O;for(let A=0;A<t.length;A+=3)f(t[A+0],b),f(t[A+1],_),f(t[A+2],T),a(b,_,T,v)}function a(v,b,_,T){let A=T+1,P=[];for(let I=0;I<=A;I++){P[I]=[];let S=v.clone().lerp(_,I/A),x=b.clone().lerp(_,I/A),E=A-I;for(let R=0;R<=E;R++)R===0&&I===A?P[I][R]=S:P[I][R]=S.clone().lerp(x,R/E)}for(let I=0;I<A;I++)for(let S=0;S<2*(A-I)-1;S++){let x=Math.floor(S/2);S%2===0?(d(P[I][x+1]),d(P[I+1][x]),d(P[I][x])):(d(P[I][x+1]),d(P[I+1][x+1]),d(P[I+1][x]))}}function c(v){let b=new O;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(v),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let v=new O;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let _=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;o.push(_,1-T)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let b=o[v+0],_=o[v+2],T=o[v+4],A=Math.max(b,_,T),P=Math.min(b,_,T);A>.9&&P<.1&&(b<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,b){let _=v*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function p(){let v=new O,b=new O,_=new O,T=new O,A=new be,P=new be,I=new be;for(let S=0,x=0;S<r.length;S+=9,x+=6){v.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),A.set(o[x+0],o[x+1]),P.set(o[x+2],o[x+3]),I.set(o[x+4],o[x+5]),T.copy(v).add(b).add(_).divideScalar(3);let E=g(T);y(A,x+0,v,E),y(P,x+2,b,E),y(I,x+4,_,E)}}function y(v,b,_,T){T<0&&v.x===1&&(o[b]=v.x-1),_.x===0&&_.z===0&&(o[b]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ci=class i extends Zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=t||(o.isVector2?new be:new O);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],l=new O,a=new _t;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ot(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ot(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Js=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=a-this.aX,f=c-this.aY;a=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},So=class extends Js{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let i=0,e=0,t=0,n=0;function s(r,o,l,a){i=r,e=l,t=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let d=(o-r)/c-(l-r)/(c+h)+(l-o)/h,f=(l-o)/h-(a-o)/(h+u)+(a-l)/u;d*=h,f*=h,s(o,l,d,f)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var oo=new O,ih=new zh,sh=new zh,rh=new zh,Eo=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(oo.subVectors(s[0],s[1]).add(s[0]),c=oo);let u=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),ih.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,g),sh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,g),rh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),sh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),rh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ih.calc(a),sh.calc(a),rh.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,l=i*i,a=i*l;return(2*t-2*n+r+o)*a+(-3*t+3*n-2*r-o)*l+r*i+t}function Eg(i,e){let t=1-i;return t*t*e}function Tg(i,e){return 2*(1-i)*i*e}function Ag(i,e){return i*i*e}function Nr(i,e,t,n){return Eg(i,e)+Tg(i,t)+Ag(i,n)}function Rg(i,e){let t=1-i;return t*t*t*e}function Cg(i,e){let t=1-i;return 3*t*t*i*e}function Ig(i,e){return 3*(1-i)*i*i*e}function Pg(i,e){return i*i*i*e}function Fr(i,e,t,n,s){return Rg(i,e)+Cg(i,t)+Ig(i,n)+Pg(i,s)}var Jr=class extends _n{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Fr(e,s.x,r.x,o.x,l.x),Fr(e,s.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends _n{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Fr(e,s.x,r.x,o.x,l.x),Fr(e,s.y,r.y,o.y,l.y),Fr(e,s.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jr=class extends _n{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends _n{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends _n{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends _n{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y),Nr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nd(l,a.x,c.x,h.x,u.x),Nd(l,a.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},fh=Object.freeze({__proto__:null,ArcCurve:So,CatmullRomCurve3:Eo,CubicBezierCurve:Jr,CubicBezierCurve3:To,EllipseCurve:Js,LineCurve:jr,LineCurve3:Ao,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:Ro,SplineCurve:ea}),Co=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fh[s.type]().fromJSON(s))}return this}},ta=class extends Co{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new jr(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Qr(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let l=new Jr(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+l,t+a,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,l,a),this}absellipse(e,t,n,s,r,o,l,a){let c=new Js(e,t,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},js=class extends ta{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ta().fromJSON(s))}return this}};function Dg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=Ug(i,e,r,t)),i.length>80*t){l=1/0,a=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<l&&(l=f),p<a&&(a=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return na(r,o,t,l,a,c,0),o}function Pf(i,e,t,n,s){let r;if(s===qg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Fd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Fd(o/n|0,i[o],i[o+1],r);return r&&Qs(r,r.next)&&(sa(r),r=r.next),r}function ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Qs(t,t.next)||Pt(t.prev,t,t.next)===0)){if(sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function na(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Hg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?Ng(i,n,s,r):Lg(i)){e.push(a.i,i.i,c.i),sa(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=Fg(ss(i),e),na(i,e,t,n,s,r,2)):o===2&&kg(i,e,t,n,s,r):na(ss(i),e,t,n,s,r,1);break}}}function Lg(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,l=e.y,a=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),d=Math.max(s,r,o),f=Math.max(l,a,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Pr(s,l,r,a,o,c,p.x,p.y)&&Pt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ng(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(l,a,c),p=Math.min(h,u,d),y=Math.max(l,a,c),g=Math.max(h,u,d),m=ph(f,p,e,t,n),v=ph(y,g,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=v;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Pr(l,h,a,u,c,d,b.x,b.y)&&Pt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Pr(l,h,a,u,c,d,_.x,_.y)&&Pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Pr(l,h,a,u,c,d,b.x,b.y)&&Pt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Pr(l,h,a,u,c,d,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Qs(n,s)&&Lf(n,t,t.next,s)&&ia(n,s)&&ia(s,n)&&(e.push(n.i,t.i,s.i),sa(t),sa(t.next),t=i=s),t=t.next}while(t!==i);return ss(t)}function kg(i,e,t,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Xg(o,l)){let a=Nf(o,l);o=ss(o,o.next),a=ss(a,a.next),na(o,e,t,n,s,r,0),na(a,e,t,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function Ug(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let l=e[r]*n,a=r<o-1?e[r+1]*n:i.length,c=Pf(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(Wg(c))}s.sort(Bg);for(let r=0;r<s.length;r++)t=Og(s[r],t);return t}function Bg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Og(i,e){let t=zg(i,e);if(!t)return e;let n=Nf(t,i);return ss(n,n.next),ss(t,t.next)}function zg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Qs(i,t))return t;do{if(Qs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Df(s<c?n:r,s,a,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ia(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Gg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==l);return o}function Gg(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Hg(i,e,t,n){let s=i;do s.z===0&&(s.z=ph(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vg(s)}function Vg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,l=0;for(let c=0;c<t&&(l++,o=o.nextZ,!!o);c++);let a=t;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ph(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Wg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Df(i,e,t,n,s,r,o,l){return(s-o)*(e-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(n-l)}function Pr(i,e,t,n,s,r,o,l){return!(i===o&&e===l)&&Df(i,e,t,n,s,r,o,l)}function Xg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yg(i,e)&&(ia(i,e)&&ia(e,i)&&$g(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Qs(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qs(i,e){return i.x===e.x&&i.y===e.y}function Lf(i,e,t,n){let s=co(Pt(i,e,t)),r=co(Pt(i,e,n)),o=co(Pt(t,n,i)),l=co(Pt(t,n,e));return!!(s!==r&&o!==l||s===0&&lo(i,t,e)||r===0&&lo(i,n,e)||o===0&&lo(t,i,n)||l===0&&lo(t,e,n))}function lo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function co(i){return i>0?1:i<0?-1:0}function Yg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ia(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function $g(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nf(i,e){let t=mh(i.i,i.x,i.y),n=mh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fd(i,e,t,n){let s=mh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gh=class{static triangulate(e,t,n=2){return Dg(e,t,n)}},es=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kd(e),Ud(n,e);let o=e.length;t.forEach(kd);for(let a=0;a<t.length;a++)s.push(o),o+=t[a].length,Ud(n,t[a]);let l=gh.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function kd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ud(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ra=class i extends Tt{constructor(e=new js([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,a=e.length;l<a;l++){let c=e[l];o(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(l){let a=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Kg,b,_=!1,T,A,P,I;m&&(b=m.getSpacedPoints(h),_=!0,d=!1,T=m.computeFrenetFrames(h,!1),A=new O,P=new O,I=new O),d||(g=0,f=0,p=0,y=0);let S=l.extractPoints(c),x=S.shape,E=S.holes;if(!es.isClockWise(x)){x=x.reverse();for(let J=0,Q=E.length;J<Q;J++){let q=E[J];es.isClockWise(q)&&(E[J]=q.reverse())}}function L(J){let q=10000000000000001e-36,Z=J[0];for(let ae=1;ae<=J.length;ae++){let ce=ae%J.length,ge=J[ce],Ne=ge.x-Z.x,He=ge.y-Z.y,w=Ne*Ne+He*He,M=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(Z.x),Math.abs(Z.y)),C=q*M*M;if(w<=C){J.splice(ce,1),ae--;continue}Z=ge}}L(x),E.forEach(L);let U=E.length,B=x;for(let J=0;J<U;J++){let Q=E[J];x=x.concat(Q)}function G(J,Q,q){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(Q,q)}let V=x.length;function H(J,Q,q){let Z,ae,ce,ge=J.x-Q.x,Ne=J.y-Q.y,He=q.x-J.x,w=q.y-J.y,M=ge*ge+Ne*Ne,C=ge*w-Ne*He;if(Math.abs(C)>Number.EPSILON){let F=Math.sqrt(M),j=Math.sqrt(He*He+w*w),X=Q.x-Ne/F,ve=Q.y+ge/F,re=q.x-w/j,Ee=q.y+He/j,Pe=((re-X)*w-(Ee-ve)*He)/(ge*w-Ne*He);Z=X+ge*Pe-J.x,ae=ve+Ne*Pe-J.y;let le=Z*Z+ae*ae;if(le<=2)return new be(Z,ae);ce=Math.sqrt(le/2)}else{let F=!1;ge>Number.EPSILON?He>Number.EPSILON&&(F=!0):ge<-Number.EPSILON?He<-Number.EPSILON&&(F=!0):Math.sign(Ne)===Math.sign(w)&&(F=!0),F?(Z=-Ne,ae=ge,ce=Math.sqrt(M)):(Z=ge,ae=Ne,ce=Math.sqrt(M/2))}return new be(Z/ce,ae/ce)}let te=[];for(let J=0,Q=B.length,q=Q-1,Z=J+1;J<Q;J++,q++,Z++)q===Q&&(q=0),Z===Q&&(Z=0),te[J]=H(B[J],B[q],B[Z]);let oe=[],fe,Ie=te.concat();for(let J=0,Q=U;J<Q;J++){let q=E[J];fe=[];for(let Z=0,ae=q.length,ce=ae-1,ge=Z+1;Z<ae;Z++,ce++,ge++)ce===ae&&(ce=0),ge===ae&&(ge=0),fe[Z]=H(q[Z],q[ce],q[ge]);oe.push(fe),Ie=Ie.concat(fe)}let ze;if(g===0)ze=es.triangulateShape(B,E);else{let J=[],Q=[];for(let q=0;q<g;q++){let Z=q/g,ae=f*Math.cos(Z*Math.PI/2),ce=p*Math.sin(Z*Math.PI/2)+y;for(let ge=0,Ne=B.length;ge<Ne;ge++){let He=G(B[ge],te[ge],ce);De(He.x,He.y,-ae),Z===0&&J.push(He)}for(let ge=0,Ne=U;ge<Ne;ge++){let He=E[ge];fe=oe[ge];let w=[];for(let M=0,C=He.length;M<C;M++){let F=G(He[M],fe[M],ce);De(F.x,F.y,-ae),Z===0&&w.push(F)}Z===0&&Q.push(w)}}ze=es.triangulateShape(J,Q)}let ye=ze.length,de=p+y;for(let J=0;J<V;J++){let Q=d?G(x[J],Ie[J],de):x[J];_?(P.copy(T.normals[0]).multiplyScalar(Q.x),A.copy(T.binormals[0]).multiplyScalar(Q.y),I.copy(b[0]).add(P).add(A),De(I.x,I.y,I.z)):De(Q.x,Q.y,0)}for(let J=1;J<=h;J++)for(let Q=0;Q<V;Q++){let q=d?G(x[Q],Ie[Q],de):x[Q];_?(P.copy(T.normals[J]).multiplyScalar(q.x),A.copy(T.binormals[J]).multiplyScalar(q.y),I.copy(b[J]).add(P).add(A),De(I.x,I.y,I.z)):De(q.x,q.y,u/h*J)}for(let J=g-1;J>=0;J--){let Q=J/g,q=f*Math.cos(Q*Math.PI/2),Z=p*Math.sin(Q*Math.PI/2)+y;for(let ae=0,ce=B.length;ae<ce;ae++){let ge=G(B[ae],te[ae],Z);De(ge.x,ge.y,u+q)}for(let ae=0,ce=E.length;ae<ce;ae++){let ge=E[ae];fe=oe[ae];for(let Ne=0,He=ge.length;Ne<He;Ne++){let w=G(ge[Ne],fe[Ne],Z);_?De(w.x,w.y+b[h-1].y,b[h-1].x+q):De(w.x,w.y,u+q)}}}Y(),ne();function Y(){let J=s.length/3;if(d){let Q=0,q=V*Q;for(let Z=0;Z<ye;Z++){let ae=ze[Z];k(ae[2]+q,ae[1]+q,ae[0]+q)}Q=h+g*2,q=V*Q;for(let Z=0;Z<ye;Z++){let ae=ze[Z];k(ae[0]+q,ae[1]+q,ae[2]+q)}}else{for(let Q=0;Q<ye;Q++){let q=ze[Q];k(q[2],q[1],q[0])}for(let Q=0;Q<ye;Q++){let q=ze[Q];k(q[0]+V*h,q[1]+V*h,q[2]+V*h)}}n.addGroup(J,s.length/3-J,0)}function ne(){let J=s.length/3,Q=0;me(B,Q),Q+=B.length;for(let q=0,Z=E.length;q<Z;q++){let ae=E[q];me(ae,Q),Q+=ae.length}n.addGroup(J,s.length/3-J,1)}function me(J,Q){let q=J.length;for(;--q>=0;){let Z=q,ae=q-1;ae<0&&(ae=J.length-1);for(let ce=0,ge=h+g*2;ce<ge;ce++){let Ne=V*ce,He=V*(ce+1),w=Q+Z+Ne,M=Q+ae+Ne,C=Q+ae+He,F=Q+Z+He;he(w,M,C,F)}}}function De(J,Q,q){a.push(J),a.push(Q),a.push(q)}function k(J,Q,q){Me(J),Me(Q),Me(q);let Z=s.length/3,ae=v.generateTopUV(n,s,Z-3,Z-2,Z-1);N(ae[0]),N(ae[1]),N(ae[2])}function he(J,Q,q,Z){Me(J),Me(Q),Me(Z),Me(Q),Me(q),Me(Z);let ae=s.length/3,ce=v.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);N(ce[0]),N(ce[1]),N(ce[3]),N(ce[1]),N(ce[2]),N(ce[3])}function Me(J){s.push(a[J*3+0]),s.push(a[J*3+1]),s.push(a[J*3+2])}function N(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fh[s.type]().fromJSON(s)),new i(n,e.options)}},Kg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],l=e[n*3],a=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,o),new be(l,a),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],l=e[t*3+1],a=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new be(o,1-a),new be(c,1-u),new be(d,1-p),new be(y,1-m)]:[new be(l,1-a),new be(h,1-u),new be(f,1-p),new be(g,1-m)]}};function Zg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dn=class i extends Zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},aa=class i extends Tt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/t,u=new O,d=new be,f=new O,p=new O,y=new O,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case e.length-1:a.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),a.push(f.x,f.y,f.z),y.copy(p)}for(let v=0;v<=t;v++){let b=n+v*h*s,_=Math.sin(b),T=Math.cos(b);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*_,u.y=e[A].y,u.z=e[A].x*T,o.push(u.x,u.y,u.z),d.x=v/t,d.y=A/(e.length-1),l.push(d.x,d.y);let P=a[3*A+0]*_,I=a[3*A+1],S=a[3*A+0]*T;c.push(P,I,S)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let _=b+v*e.length,T=_,A=_+e.length,P=_+e.length+1,I=_+1;r.push(T,A,I),r.push(P,I,A)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(l,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var rs=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=e/l,d=t/a,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let v=m*d-o;for(let b=0;b<c;b++){let _=b*u-r;p.push(_,-v,0),y.push(0,0,1),g.push(b/l),g.push(1-m/a)}}for(let m=0;m<a;m++)for(let v=0;v<l;v++){let b=v+c*m,_=v+c*(m+1),T=v+1+c*(m+1),A=v+1+c*m;f.push(b,_,A),f.push(_,T,A)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oa=class i extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],c=[],h=[],u=e,d=(t-e)/s,f=new O,p=new be;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),a.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let v=m+g,b=v,_=v+n+1,T=v+n+2,A=v+1;l.push(b,_,A),l.push(_,T,A)}}this.setIndex(l),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var On=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new O,d=new O,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,_=0;m===0&&o===0?_=.5/t:m===n&&a===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let A=T/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+b*l),u.y=e*Math.cos(o+b*l),u.z=e*Math.sin(s+A*r)*Math.sin(o+b*l),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(A+_,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let b=h[m][v+1],_=h[m][v],T=h[m+1][v],A=h[m+1][v+1];(m!==0||o>0)&&f.push(b,_,A),(m!==n-1||a<Math.PI)&&f.push(_,T,A)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var er=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],a=[],c=[],h=new O,u=new O,d=new O;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let y=p/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(y),u.y=(e+t*Math.cos(g))*Math.sin(y),u.z=t*Math.sin(g),l.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),a.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let y=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,v=(s+1)*f+p;o.push(y,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Lt=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ii=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Io=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ho(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Po=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case lh:r=e,l=2*t-n;break;case ch:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case lh:o=e,a=2*n-t;break;case ch:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*y+.5*p,_=f*g-f*y;for(let T=0;T!==l;++T)r[T]=m*o[h+T]+v*o[c+T]+b*o[a+T]+_*o[u+T];return r}},Do=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==l;++d)r[d]=o[c+d]*u+o[a+d]*h;return r}},Lo=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case yo:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&Jg(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)a=!0;else{let u=l*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let u=l*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=yo;var Pi=class extends bn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=kr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};No.prototype.ValueTypeName="color";var Fo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Fo.prototype.ValueTypeName="number";var ko=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)hn.slerpFlat(r,0,o,c-l,o,c,a);return r}},la=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends bn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=kr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Uo.prototype.ValueTypeName="vector";var Bo=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ff=new Bo,Oo=class{constructor(e){this.manager=e!==void 0?e:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ha=class extends ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ah=new _t,Bd=new O,Od=new O,yh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),Od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Od),t.updateMatrixWorld(),ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ua=class extends Vr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xh=class extends yh{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zo=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},da=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Gh="\\[\\]\\.:\\/",jg=new RegExp("["+Gh+"]","g"),Hh="[^"+Gh+"]",Qg="[^"+Gh.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",Hh),ty=/(WCOD+)?/.source.replace("WCOD",Qg),ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),sy=new RegExp("^"+ey+ty+ny+iy+"$"),ry=["material","materials","bones","map"],vh=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jg,"")}static parseTrackName(e){let t=sy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ry.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=vh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var zd=new _t,os=class{constructor(e,t,n=0,s=1/0){this.ray=new Ys(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zd),this}intersectObject(e,t=!0,n=[]){return _h(e,this,n,t),n.sort(Gd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_h(e[s],this,n,t);return n.sort(Gd),n}};function Gd(i,e){return i.distance-e.distance}function _h(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)_h(r[o],e,t,!0)}}function Vh(i,e,t,n){let s=ay(n);switch(t){case Ph:return i*e;case il:return i*e/s.components*s.byteLength;case sl:return i*e/s.components*s.byteLength;case Lh:return i*e*2/s.components*s.byteLength;case rl:return i*e*2/s.components*s.byteLength;case Dh:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case al:return i*e*4/s.components*s.byteLength;case ga:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(e,8)/2;case ul:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Cl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pl:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ll:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ay(i){switch(i){case zn:case Ah:return{byteLength:1,components:1};case nr:case Rh:case ir:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Ni:case el:case Gn:return{byteLength:4,components:1};case Ch:case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Go);function rp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dy(i){let e=new WeakMap;function t(l,a){let c=l.array,h=l.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(a,d),i.bufferData(a,c,h),l.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,a,c){let h=a.array,u=a.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=e.get(l);a&&(i.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var fy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,py=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,my=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,by=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,My=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ey=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ty=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ay=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ly=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ky=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Uy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,By=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$y=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ky=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ex=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,rx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ax=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ux=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Px=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ov=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_v=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ev=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Av=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Pv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Uv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ov=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:fy,alphahash_pars_fragment:py,alphamap_fragment:my,alphamap_pars_fragment:gy,alphatest_fragment:yy,alphatest_pars_fragment:xy,aomap_fragment:vy,aomap_pars_fragment:_y,batching_pars_vertex:by,batching_vertex:My,begin_vertex:wy,beginnormal_vertex:Sy,bsdfs:Ey,iridescence_fragment:Ty,bumpmap_pars_fragment:Ay,clipping_planes_fragment:Ry,clipping_planes_pars_fragment:Cy,clipping_planes_pars_vertex:Iy,clipping_planes_vertex:Py,color_fragment:Dy,color_pars_fragment:Ly,color_pars_vertex:Ny,color_vertex:Fy,common:ky,cube_uv_reflection_fragment:Uy,defaultnormal_vertex:By,displacementmap_pars_vertex:Oy,displacementmap_vertex:zy,emissivemap_fragment:Gy,emissivemap_pars_fragment:Hy,colorspace_fragment:Vy,colorspace_pars_fragment:Wy,envmap_fragment:Xy,envmap_common_pars_fragment:Yy,envmap_pars_fragment:$y,envmap_pars_vertex:qy,envmap_physical_pars_fragment:rx,envmap_vertex:Ky,fog_vertex:Zy,fog_pars_vertex:Jy,fog_fragment:jy,fog_pars_fragment:Qy,gradientmap_pars_fragment:ex,lightmap_pars_fragment:tx,lights_lambert_fragment:nx,lights_lambert_pars_fragment:ix,lights_pars_begin:sx,lights_toon_fragment:ax,lights_toon_pars_fragment:ox,lights_phong_fragment:lx,lights_phong_pars_fragment:cx,lights_physical_fragment:hx,lights_physical_pars_fragment:ux,lights_fragment_begin:dx,lights_fragment_maps:fx,lights_fragment_end:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:yx,logdepthbuf_vertex:xx,map_fragment:vx,map_pars_fragment:_x,map_particle_fragment:bx,map_particle_pars_fragment:Mx,metalnessmap_fragment:wx,metalnessmap_pars_fragment:Sx,morphinstance_vertex:Ex,morphcolor_vertex:Tx,morphnormal_vertex:Ax,morphtarget_pars_vertex:Rx,morphtarget_vertex:Cx,normal_fragment_begin:Ix,normal_fragment_maps:Px,normal_pars_fragment:Dx,normal_pars_vertex:Lx,normal_vertex:Nx,normalmap_pars_fragment:Fx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:Ux,clearcoat_pars_fragment:Bx,iridescence_pars_fragment:Ox,opaque_fragment:zx,packing:Gx,premultiplied_alpha_fragment:Hx,project_vertex:Vx,dithering_fragment:Wx,dithering_pars_fragment:Xx,roughnessmap_fragment:Yx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:qx,shadowmap_pars_vertex:Kx,shadowmap_vertex:Zx,shadowmask_pars_fragment:Jx,skinbase_vertex:jx,skinning_pars_vertex:Qx,skinning_vertex:ev,skinnormal_vertex:tv,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:av,transmission_pars_fragment:ov,uv_pars_fragment:lv,uv_pars_vertex:cv,uv_vertex:hv,worldpos_vertex:uv,background_vert:dv,background_frag:fv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:yv,depth_vert:xv,depth_frag:vv,distanceRGBA_vert:_v,distanceRGBA_frag:bv,equirect_vert:Mv,equirect_frag:wv,linedashed_vert:Sv,linedashed_frag:Ev,meshbasic_vert:Tv,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Iv,meshmatcap_frag:Pv,meshnormal_vert:Dv,meshnormal_frag:Lv,meshphong_vert:Nv,meshphong_frag:Fv,meshphysical_vert:kv,meshphysical_frag:Uv,meshtoon_vert:Bv,meshtoon_frag:Ov,points_vert:zv,points_frag:Gv,shadow_vert:Hv,shadow_frag:Vv,sprite_vert:Wv,sprite_frag:Xv},Ue={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Jn={basic:{uniforms:jt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:jt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new xe(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:jt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:jt([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:jt([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new xe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:jt([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:jt([Ue.points,Ue.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:jt([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:jt([Ue.common,Ue.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:jt([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:jt([Ue.sprite,Ue.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:jt([Ue.common,Ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:jt([Ue.lights,Ue.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Jn.physical={uniforms:jt([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var kl={r:0,b:0,g:0},ds=new Un,Yv=new _t;function $v(i,e,t,n,s,r,o){let l=new xe(0),a=r===!0?0:1,c,h,u=null,d=0,f=null;function p(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function y(b){let _=!1,T=p(b);T===null?m(l,a):T&&T.isColor&&(m(T,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,_){let T=p(_);T&&(T.isCubeTexture||T.mapping===pa)?(h===void 0&&(h=new St(new sn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:us(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ds.copy(_.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(ds)),h.material.toneMapped=gt.getTransfer(T.colorSpace)!==wt,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new St(new rs(2,2),new rn({name:"BackgroundMaterial",uniforms:us(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(T.colorSpace)!==wt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(kl,Oh(i)),n.buffers.color.setClear(kl.r,kl.g,kl.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(b,_=1){l.set(b),a=_,m(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(l,a)},render:y,addToRenderList:g,dispose:v}}function qv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(x,E,R,L,U){let B=!1,G=u(L,R,E);r!==G&&(r=G,c(r.object)),B=f(x,L,R,U),B&&p(x,L,R,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(x,E,R,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function a(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,E,R){let L=R.wireframe===!0,U=n[x.id];U===void 0&&(U={},n[x.id]=U);let B=U[E.id];B===void 0&&(B={},U[E.id]=B);let G=B[L];return G===void 0&&(G=d(a()),B[L]=G),G}function d(x){let E=[],R=[],L=[];for(let U=0;U<t;U++)E[U]=0,R[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:L,object:x,attributes:{},index:null}}function f(x,E,R,L){let U=r.attributes,B=E.attributes,G=0,V=R.getAttributes();for(let H in V)if(V[H].location>=0){let oe=U[H],fe=B[H];if(fe===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(fe=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(fe=x.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function p(x,E,R,L){let U={},B=E.attributes,G=0,V=R.getAttributes();for(let H in V)if(V[H].location>=0){let oe=B[H];oe===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor));let fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),U[H]=fe,G++}r.attributes=U,r.attributesNum=G,r.index=L}function y(){let x=r.newAttributes;for(let E=0,R=x.length;E<R;E++)x[E]=0}function g(x){m(x,0)}function m(x,E){let R=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;R[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),U[x]!==E&&(i.vertexAttribDivisor(x,E),U[x]=E)}function v(){let x=r.newAttributes,E=r.enabledAttributes;for(let R=0,L=E.length;R<L;R++)E[R]!==x[R]&&(i.disableVertexAttribArray(R),E[R]=0)}function b(x,E,R,L,U,B,G){G===!0?i.vertexAttribIPointer(x,E,R,U,B):i.vertexAttribPointer(x,E,R,L,U,B)}function _(x,E,R,L){y();let U=L.attributes,B=R.getAttributes(),G=E.defaultAttributeValues;for(let V in B){let H=B[V];if(H.location>=0){let te=U[V];if(te===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(te=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(te=x.instanceColor)),te!==void 0){let oe=te.normalized,fe=te.itemSize,Ie=e.get(te);if(Ie===void 0)continue;let ze=Ie.buffer,ye=Ie.type,de=Ie.bytesPerElement,Y=ye===i.INT||ye===i.UNSIGNED_INT||te.gpuType===el;if(te.isInterleavedBufferAttribute){let ne=te.data,me=ne.stride,De=te.offset;if(ne.isInstancedInterleavedBuffer){for(let k=0;k<H.locationSize;k++)m(H.location+k,ne.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let k=0;k<H.locationSize;k++)g(H.location+k);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let k=0;k<H.locationSize;k++)b(H.location+k,fe/H.locationSize,ye,oe,me*de,(De+fe/H.locationSize*k)*de,Y)}else{if(te.isInstancedBufferAttribute){for(let ne=0;ne<H.locationSize;ne++)m(H.location+ne,te.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ne=0;ne<H.locationSize;ne++)g(H.location+ne);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let ne=0;ne<H.locationSize;ne++)b(H.location+ne,fe/H.locationSize,ye,oe,fe*de,fe/H.locationSize*ne*de,Y)}}else if(G!==void 0){let oe=G[V];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(H.location,oe);break;case 3:i.vertexAttrib3fv(H.location,oe);break;case 4:i.vertexAttrib4fv(H.location,oe);break;default:i.vertexAttrib1fv(H.location,oe)}}}}v()}function T(){I();for(let x in n){let E=n[x];for(let R in E){let L=E[R];for(let U in L)h(L[U].object),delete L[U];delete E[R]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;let E=n[x.id];for(let R in E){let L=E[R];for(let U in L)h(L[U].object),delete L[U];delete E[R]}delete n[x.id]}function P(x){for(let E in n){let R=n[E];if(R[x.id]===void 0)continue;let L=R[x.id];for(let U in L)h(L[U].object),delete L[U];delete R[x.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Kv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function l(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function a(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let y=0;y<u;y++)p+=h[y]*d[y];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function Zv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==fn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(P){let I=P===ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==zn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Gn&&!I)}function a(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function Jv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new An,l=new nt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,b=v*4,_=m.clippingState||null;a.value=_,_=h(p,d,b,f);for(let T=0;T!==b;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=a.value,p!==!0||g===null){let m=f+y*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=f;b!==y;++b,_+=4)o.copy(u[b]).applyMatrix4(v,l),o.normal.toArray(g,_),g[_+3]=o.constant}a.value=g,a.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function jv(i){let e=new WeakMap;function t(o,l){return l===Jo?o.mapping=ls:l===jo&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){let l=o.mapping;if(l===Jo||l===jo)if(e.has(o)){let a=e.get(o).texture;return t(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let c=new Mo(a.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var lr=4,kf=[.125,.215,.35,.446,.526,.582],ms=20,Wh=new ua,Uf=new xe,Xh=null,Yh=0,$h=0,qh=!1,ps=(1+Math.sqrt(5))/2,or=1/ps,Bf=[new O(-ps,or,0),new O(ps,or,0),new O(-or,0,ps),new O(or,0,ps),new O(0,ps,-or),new O(0,ps,or),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Qv=new O,Ol=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=Qv}=r;Xh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a,l),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xh,Yh,$h),this._renderer.xr.enabled=qh,e.scissorTest=!1,Ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ir,format:fn,colorSpace:is,depthBuffer:!1},s=Of(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Of(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(r)),this._blurMaterial=t1(r,e,t)}return s}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,Wh)}_sceneToCubeUV(e,t,n,s,r){let a=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Uf),u.toneMapping=gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Bn({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new St(new sn,y),m=!1,v=e.background;v?v.isColor&&(y.color.copy(v),e.background=null,m=!0):(y.color.copy(Uf),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(a.up.set(0,c[b],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+h[b],r.y,r.z)):_===1?(a.up.set(0,0,c[b]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+h[b],r.z)):(a.up.set(0,c[b],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;Ul(s,_*T,b>2?T:0,T,T),u.setRenderTarget(s),m&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ls||e.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;let a=this._cubeSize;Ul(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,Wh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Bf[(s-r-1)%Bf.length];this._blur(e,r-1,r,o,l)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,l){let a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ms-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):ms;g>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ms}`);let m=[],v=0;for(let P=0;P<ms;++P){let I=P/y,S=Math.exp(-I*I/2);m.push(S),P===0?v+=S:P<g&&(v+=2*S)}for(let P=0;P<m.length;P++)m[P]=m[P]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-n;let _=this._sizeLods[s],T=3*_*(s>b-lr?s-b+lr:0),A=4*(this._cubeSize-_);Ul(t,T,A,3*_,2*_),a.setRenderTarget(t),a.render(u,Wh)}};function e1(i){let e=[],t=[],n=[],s=i,r=i-lr+1+kf.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);t.push(l);let a=1/l;o>i-lr?a=kf[o-i+lr-1]:o===0&&(a=0),n.push(a);let c=1/(l-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,y=3,g=2,m=1,v=new Float32Array(y*p*f),b=new Float32Array(g*p*f),_=new Float32Array(m*p*f);for(let A=0;A<f;A++){let P=A%3*2/3-1,I=A>2?0:-1,S=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];v.set(S,y*p*A),b.set(d,g*p*A);let x=[A,A,A,A,A,A];_.set(x,m*p*A)}let T=new Tt;T.setAttribute("position",new it(v,y)),T.setAttribute("uv",new it(b,g)),T.setAttribute("faceIndex",new it(_,m)),e.push(T),s>lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Of(i,e,t){let n=new $n(i,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ul(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function t1(i,e,t){let n=new Float32Array(ms),s=new O(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function zf(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Gf(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function su(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function n1(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){let a=l.mapping,c=a===Jo||a===jo,h=a===ls||a===cs;if(c||h){let u=e.get(l),d=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return t===null&&(t=new Ol(i)),u=c?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{let f=l.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Ol(i)),u=c?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let a=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&a++;return a===c}function r(l){let a=l.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function i1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function s1(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function a(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,y=0;if(f!==null){let v=f.array;y=f.version;for(let b=0,_=v.length;b<_;b+=3){let T=v[b+0],A=v[b+1],P=v[b+2];d.push(T,A,A,P,P,T)}}else if(p!==void 0){let v=p.array;y=p.version;for(let b=0,_=v.length/3-1;b<_;b+=3){let T=b+0,A=b+1,P=b+2;d.push(T,A,A,P,P,T)}}else return;let g=new(Bh(d)?Hr:Gr)(d,1);g.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:l,update:a,getWireframeAttribute:h}}function r1(i,e,t){let n;function s(d){n=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function a(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,y){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,p);let m=0;for(let v=0;v<p;v++)m+=f[v]*y[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function a1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,e,t){let n=new WeakMap,s=new Rt;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(l),l.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let _=l.attributes.position.count*b,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*T*4*u),P=new zr(A,_,T,u);P.type=Gn,P.needsUpdate=!0;let I=b*4;for(let x=0;x<u;x++){let E=g[x],R=m[x],L=v[x],U=_*T*4*x;for(let B=0;B<E.count;B++){let G=B*I;f===!0&&(s.fromBufferAttribute(E,B),A[U+G+0]=s.x,A[U+G+1]=s.y,A[U+G+2]=s.z,A[U+G+3]=0),p===!0&&(s.fromBufferAttribute(R,B),A[U+G+4]=s.x,A[U+G+5]=s.y,A[U+G+6]=s.z,A[U+G+7]=0),y===!0&&(s.fromBufferAttribute(L,B),A[U+G+8]=s.x,A[U+G+9]=s.y,A[U+G+10]=s.z,A[U+G+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new be(_,T)},n.set(l,d),l.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function l1(i,e,t,n){let s=new WeakMap;function r(a){let c=n.render.frame,h=a.geometry,u=e.get(a,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),s.get(a)!==c&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),s.set(a,c))),a.isSkinnedMesh){let d=a.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function l(a){let c=a.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ap=new un,Hf=new qr(1,1),op=new zr,lp=new _o,cp=new Wr,Vf=[],Wf=[],Xf=new Float32Array(16),Yf=new Float32Array(9),$f=new Float32Array(4);function hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gl(i,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function c1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function f1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),zt(t,n)}}function p1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Yf.set(n),i.uniformMatrix3fv(this.addr,!1,Yf),zt(t,n)}}function m1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),zt(t,n)}}function g1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function _1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function S1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hf.compareFunction=Fh,r=Hf):r=ap,t.setTexture2D(e||r,s)}function E1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lp,s)}function T1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||cp,s)}function A1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||op,s)}function R1(i){switch(i){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return d1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return y1;case 35668:case 35672:return x1;case 35669:case 35673:return v1;case 5125:return _1;case 36294:return b1;case 36295:return M1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(i,e){i.uniform1fv(this.addr,e)}function I1(i,e){let t=hr(e,this.size,2);i.uniform2fv(this.addr,t)}function P1(i,e){let t=hr(e,this.size,3);i.uniform3fv(this.addr,t)}function D1(i,e){let t=hr(e,this.size,4);i.uniform4fv(this.addr,t)}function L1(i,e){let t=hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function N1(i,e){let t=hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function F1(i,e){let t=hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function k1(i,e){i.uniform1iv(this.addr,e)}function U1(i,e){i.uniform2iv(this.addr,e)}function B1(i,e){i.uniform3iv(this.addr,e)}function O1(i,e){i.uniform4iv(this.addr,e)}function z1(i,e){i.uniform1uiv(this.addr,e)}function G1(i,e){i.uniform2uiv(this.addr,e)}function H1(i,e){i.uniform3uiv(this.addr,e)}function V1(i,e){i.uniform4uiv(this.addr,e)}function W1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ap,r[o])}function X1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lp,r[o])}function Y1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||cp,r[o])}function $1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||op,r[o])}function q1(i){switch(i){case 5126:return C1;case 35664:return I1;case 35665:return P1;case 35666:return D1;case 35674:return L1;case 35675:return N1;case 35676:return F1;case 5124:case 35670:return k1;case 35667:case 35671:return U1;case 35668:case 35672:return B1;case 35669:case 35673:return O1;case 5125:return z1;case 36294:return G1;case 36295:return H1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return $1}}var Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R1(t.type)}},Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q1(t.type)}},jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function qf(i,e){i.seq.push(e),i.map[e.id]=e}function K1(i,e,t){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),o=Kh.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){qf(t,c===void 0?new Zh(l,i,e):new Jh(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new jh(l),qf(t,u)),t=u}}}var cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);K1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Z1=37297,J1=0;function j1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var Zf=new nt;function Q1(i){gt._getMatrix(Zf,gt.workingColorSpace,i);let e=`mat3( ${Zf.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Ur:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+j1(i.getShaderSource(e),l)}else return r}function e_(i,e){let t=Q1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t_(i,e){let t;switch(e){case uf:t="Linear";break;case df:t="Reinhard";break;case ff:t="Cineon";break;case Zo:t="ACESFilmic";break;case mf:t="AgX";break;case gf:t="Neutral";break;case pf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bl=new O;function n_(){gt.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function s_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function _a(i){return i!==""}function jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(i){return i.replace(a_,l_)}var o_=new Map;function l_(i,e){let t=at[e];if(t===void 0){let n=o_.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qh(t)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace(c_,h_)}function h_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function u_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ho?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function d_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:e="ENVMAP_MODE_REFRACTION";break}return e}function p_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eh:e="ENVMAP_BLENDING_MULTIPLY";break;case cf:e="ENVMAP_BLENDING_MIX";break;case hf:e="ENVMAP_BLENDING_ADD";break}return e}function m_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function g_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=u_(t),c=d_(t),h=f_(t),u=p_(t),d=m_(t),f=i_(t),p=s_(r),y=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_a).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_a).join(`
`),m.length>0&&(m+=`
`)):(g=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),m=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?at.tonemapping_pars_fragment:"",t.toneMapping!==gi?t_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,e_("linearToOutputTexel",t.outputColorSpace),n_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),o=Qh(o),o=jf(o,t),o=Qf(o,t),l=Qh(l),l=jf(l,t),l=Qf(l,t),o=ep(o),l=ep(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+g+o,_=v+m+l,T=Kf(s,s.VERTEX_SHADER,b),A=Kf(s,s.FRAGMENT_SHADER,_);s.attachShader(y,T),s.attachShader(y,A),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(y)||"",L=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(A)||"",B=R.trim(),G=L.trim(),V=U.trim(),H=!0,te=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,A);else{let oe=Jf(s,T,"vertex"),fe=Jf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+oe+`
`+fe)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(G===""||V==="")&&(te=!1);te&&(E.diagnostics={runnable:H,programLog:B,vertexShader:{log:G,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(T),s.deleteShader(A),I=new cr(s,y),S=r_(s,y)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,Z1)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=A,this}var y_=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function x_(i,e,t,n,s,r,o){let l=new $s,a=new eu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,x,E,R,L){let U=R.fog,B=L.geometry,G=S.isMeshStandardMaterial?R.environment:null,V=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),H=V&&V.mapping===pa?V.image.height:null,te=p[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let oe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=oe!==void 0?oe.length:0,Ie=0;B.morphAttributes.position!==void 0&&(Ie=1),B.morphAttributes.normal!==void 0&&(Ie=2),B.morphAttributes.color!==void 0&&(Ie=3);let ze,ye,de,Y;if(te){let dt=Jn[te];ze=dt.vertexShader,ye=dt.fragmentShader}else ze=S.vertexShader,ye=S.fragmentShader,a.update(S),de=a.getVertexShaderID(S),Y=a.getFragmentShaderID(S);let ne=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,k=L.isBatchedMesh===!0,he=!!S.map,Me=!!S.matcap,N=!!V,J=!!S.aoMap,Q=!!S.lightMap,q=!!S.bumpMap,Z=!!S.normalMap,ae=!!S.displacementMap,ce=!!S.emissiveMap,ge=!!S.metalnessMap,Ne=!!S.roughnessMap,He=S.anisotropy>0,w=S.clearcoat>0,M=S.dispersion>0,C=S.iridescence>0,F=S.sheen>0,j=S.transmission>0,X=He&&!!S.anisotropyMap,ve=w&&!!S.clearcoatMap,re=w&&!!S.clearcoatNormalMap,Ee=w&&!!S.clearcoatRoughnessMap,Pe=C&&!!S.iridescenceMap,le=C&&!!S.iridescenceThicknessMap,we=F&&!!S.sheenColorMap,$e=F&&!!S.sheenRoughnessMap,Ge=!!S.specularMap,Le=!!S.specularColorMap,We=!!S.specularIntensityMap,z=j&&!!S.transmissionMap,pe=j&&!!S.thicknessMap,Ae=!!S.gradientMap,Fe=!!S.alphaMap,Se=S.alphaTest>0,ue=!!S.alphaHash,Ve=!!S.extensions,je=gi;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(je=i.toneMapping);let bt={shaderID:te,shaderType:S.type,shaderName:S.name,vertexShader:ze,fragmentShader:ye,defines:S.defines,customVertexShaderID:de,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:k,batchingColor:k&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:is,alphaToCoverage:!!S.alphaToCoverage,map:he,matcap:Me,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:H,aoMap:J,lightMap:Q,bumpMap:q,normalMap:Z,displacementMap:d&&ae,emissiveMap:ce,normalMapObjectSpace:Z&&S.normalMapType===vf,normalMapTangentSpace:Z&&S.normalMapType===Nh,metalnessMap:ge,roughnessMap:Ne,anisotropy:He,anisotropyMap:X,clearcoat:w,clearcoatMap:ve,clearcoatNormalMap:re,clearcoatRoughnessMap:Ee,dispersion:M,iridescence:C,iridescenceMap:Pe,iridescenceThicknessMap:le,sheen:F,sheenColorMap:we,sheenRoughnessMap:$e,specularMap:Ge,specularColorMap:Le,specularIntensityMap:We,transmission:j,transmissionMap:z,thicknessMap:pe,gradientMap:Ae,opaque:S.transparent===!1&&S.blending===ts&&S.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Se,alphaHash:ue,combine:S.combine,mapUv:he&&y(S.map.channel),aoMapUv:J&&y(S.aoMap.channel),lightMapUv:Q&&y(S.lightMap.channel),bumpMapUv:q&&y(S.bumpMap.channel),normalMapUv:Z&&y(S.normalMap.channel),displacementMapUv:ae&&y(S.displacementMap.channel),emissiveMapUv:ce&&y(S.emissiveMap.channel),metalnessMapUv:ge&&y(S.metalnessMap.channel),roughnessMapUv:Ne&&y(S.roughnessMap.channel),anisotropyMapUv:X&&y(S.anisotropyMap.channel),clearcoatMapUv:ve&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:le&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:$e&&y(S.sheenRoughnessMap.channel),specularMapUv:Ge&&y(S.specularMap.channel),specularColorMapUv:Le&&y(S.specularColorMap.channel),specularIntensityMapUv:We&&y(S.specularIntensityMap.channel),transmissionMapUv:z&&y(S.transmissionMap.channel),thicknessMapUv:pe&&y(S.thicknessMap.channel),alphaMapUv:Fe&&y(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Z||He),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(he||Fe),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ie,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:he&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:ce&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zn,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ve&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&S.extensions.multiDraw===!0||k)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function m(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)x.push(E),x.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(v(x,S),b(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function v(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){l.disableAll(),x.supportsVertexTextures&&l.enable(0),x.instancing&&l.enable(1),x.instancingColor&&l.enable(2),x.instancingMorph&&l.enable(3),x.matcap&&l.enable(4),x.envMap&&l.enable(5),x.normalMapObjectSpace&&l.enable(6),x.normalMapTangentSpace&&l.enable(7),x.clearcoat&&l.enable(8),x.iridescence&&l.enable(9),x.alphaTest&&l.enable(10),x.vertexColors&&l.enable(11),x.vertexAlphas&&l.enable(12),x.vertexUv1s&&l.enable(13),x.vertexUv2s&&l.enable(14),x.vertexUv3s&&l.enable(15),x.vertexTangents&&l.enable(16),x.anisotropy&&l.enable(17),x.alphaHash&&l.enable(18),x.batching&&l.enable(19),x.dispersion&&l.enable(20),x.batchingColor&&l.enable(21),x.gradientMap&&l.enable(22),S.push(l.mask),l.disableAll(),x.fog&&l.enable(0),x.useFog&&l.enable(1),x.flatShading&&l.enable(2),x.logarithmicDepthBuffer&&l.enable(3),x.reversedDepthBuffer&&l.enable(4),x.skinning&&l.enable(5),x.morphTargets&&l.enable(6),x.morphNormals&&l.enable(7),x.morphColors&&l.enable(8),x.premultipliedAlpha&&l.enable(9),x.shadowMapEnabled&&l.enable(10),x.doubleSided&&l.enable(11),x.flipSided&&l.enable(12),x.useDepthPacking&&l.enable(13),x.dithering&&l.enable(14),x.transmission&&l.enable(15),x.sheen&&l.enable(16),x.opaque&&l.enable(17),x.pointsUvs&&l.enable(18),x.decodeVideoTexture&&l.enable(19),x.decodeVideoTextureEmissive&&l.enable(20),x.alphaToCoverage&&l.enable(21),S.push(l.mask)}function _(S){let x=p[S.type],E;if(x){let R=Jn[x];E=If.clone(R.uniforms)}else E=S.uniforms;return E}function T(S,x){let E;for(let R=0,L=h.length;R<L;R++){let U=h[R];if(U.cacheKey===x){E=U,++E.usedTimes;break}}return E===void 0&&(E=new g_(i,x,S,r),h.push(E)),E}function A(S){if(--S.usedTimes===0){let x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function P(S){a.remove(S)}function I(){a.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:I}}function v_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function __(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,p,y,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:y,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=y,m.group=g),e++,m}function l(u,d,f,p,y,g){let m=o(u,d,f,p,y,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function a(u,d,f,p,y,g){let m=o(u,d,f,p,y,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||__),n.length>1&&n.sort(d||np),s.length>1&&s.sort(d||np)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:a,finish:h,sort:c}}function b_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ip,i.set(n,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function M_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new xe};break;case"SpotLight":t={position:new O,direction:new O,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function w_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var S_=0;function E_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function T_(i){let e=new M_,t=w_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new _t,o=new _t;function l(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,y=0,g=0,m=0,v=0,b=0,_=0,T=0,A=0,P=0;c.sort(E_);for(let S=0,x=c.length;S<x;S++){let E=c[S],R=E.color,L=E.intensity,U=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=R.r*L,u+=R.g*L,d+=R.b*L;else if(E.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(E.sh.coefficients[G],L);P++}else if(E.isDirectionalLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,H=t.get(E);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=E.shadow.matrix,v++}n.directional[f]=G,f++}else if(E.isSpotLight){let G=e.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(R).multiplyScalar(L),G.distance=U,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[y]=G;let V=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,V.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[y]=V.matrix,E.castShadow){let H=t.get(E);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=B,_++}y++}else if(E.isRectAreaLight){let G=e.get(E);G.color.copy(R).multiplyScalar(L),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=G,g++}else if(E.isPointLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let V=E.shadow,H=t.get(E);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=E.shadow.matrix,b++}n.point[p]=G,p++}else if(E.isHemisphereLight){let G=e.get(E);G.skyColor.copy(E.color).multiplyScalar(L),G.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[m]=G,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==p||I.spotLength!==y||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==v||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,I.directionalLength=f,I.pointLength=p,I.spotLength=y,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=v,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=P,n.version=S_++)}function a(c,h){let u=0,d=0,f=0,p=0,y=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let b=c[m];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:l,setupView:a,state:n}}function sp(i){let e=new T_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function l(){e.setup(t)}function a(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:a,pushLight:r,pushShadow:o}}function A_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new sp(i),e.set(s,[l])):r>=o.length?(l=new sp(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function I_(i,e,t){let n=new Zs,s=new be,r=new be,o=new Rt,l=new Ii({depthPacking:ar}),a=new Io,c={},h=t.maxTextureSize,u={[hi]:an,[an]:hi,[Zn]:Zn},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Tt;p.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new St(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let m=this.type;this.render=function(A,P,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),x=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(mi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=m!==Kn&&this.type===Kn,U=m===Kn&&this.type!==Kn;for(let B=0,G=A.length;B<G;B++){let V=A[B],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let te=H.getFrameExtents();if(s.multiply(te),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,H.mapSize.y=r.y)),H.map===null||L===!0||U===!0){let fe=this.type!==Kn?{minFilter:ln,magFilter:ln}:{};H.map!==null&&H.map.dispose(),H.map=new $n(s.x,s.y,fe),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let oe=H.getViewportCount();for(let fe=0;fe<oe;fe++){let Ie=H.getViewport(fe);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),R.viewport(o),H.updateMatrices(V,fe),n=H.getFrustum(),_(P,I,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===Kn&&v(H,I),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,x,E)};function v(A,P){let I=e.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new $n(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,I,d,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,I,f,y,null)}function b(A,P,I,S){let x=null,E=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)x=E;else if(x=I.isPointLight===!0?a:l,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let R=x.uuid,L=P.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let B=U[L];B===void 0&&(B=x.clone(),U[L]=B,P.addEventListener("dispose",T)),x=B}if(x.visible=P.visible,x.wireframe=P.wireframe,S===Kn?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:u[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let R=i.properties.get(x);R.light=I}return x}function _(A,P,I,S,x){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Kn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let L=e.update(A),U=A.material;if(Array.isArray(U)){let B=L.groups;for(let G=0,V=B.length;G<V;G++){let H=B[G],te=U[H.materialIndex];if(te&&te.visible){let oe=b(A,te,S,x);A.onBeforeShadow(i,A,P,I,L,oe,H),i.renderBufferDirect(I,null,L,oe,A,H),A.onAfterShadow(i,A,P,I,L,oe,H)}}}else if(U.visible){let B=b(A,U,S,x);A.onBeforeShadow(i,A,P,I,L,B,null),i.renderBufferDirect(I,null,L,B,A,null),A.onAfterShadow(i,A,P,I,L,B,null)}}let R=A.children;for(let L=0,U=R.length;L<U;L++)_(R[L],P,I,S,x)}function T(A){A.target.removeEventListener("dispose",T);for(let I in c){let S=c[I],x=A.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}var P_={[Vo]:Wo,[Xo]:qo,[Yo]:Ko,[ns]:$o,[Wo]:Vo,[qo]:Xo,[Ko]:Yo,[$o]:ns};function D_(i,e){function t(){let z=!1,pe=new Rt,Ae=null,Fe=new Rt(0,0,0,0);return{setMask:function(Se){Ae!==Se&&!z&&(i.colorMask(Se,Se,Se,Se),Ae=Se)},setLocked:function(Se){z=Se},setClear:function(Se,ue,Ve,je,bt){bt===!0&&(Se*=je,ue*=je,Ve*=je),pe.set(Se,ue,Ve,je),Fe.equals(pe)===!1&&(i.clearColor(Se,ue,Ve,je),Fe.copy(pe))},reset:function(){z=!1,Ae=null,Fe.set(-1,0,0,0)}}}function n(){let z=!1,pe=!1,Ae=null,Fe=null,Se=null;return{setReversed:function(ue){if(pe!==ue){let Ve=e.get("EXT_clip_control");ue?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),pe=ue;let je=Se;Se=null,this.setClear(je)}},getReversed:function(){return pe},setTest:function(ue){ue?ne(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(ue){Ae!==ue&&!z&&(i.depthMask(ue),Ae=ue)},setFunc:function(ue){if(pe&&(ue=P_[ue]),Fe!==ue){switch(ue){case Vo:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=ue}},setLocked:function(ue){z=ue},setClear:function(ue){Se!==ue&&(pe&&(ue=1-ue),i.clearDepth(ue),Se=ue)},reset:function(){z=!1,Ae=null,Fe=null,Se=null,pe=!1}}}function s(){let z=!1,pe=null,Ae=null,Fe=null,Se=null,ue=null,Ve=null,je=null,bt=null;return{setTest:function(dt){z||(dt?ne(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(dt){pe!==dt&&!z&&(i.stencilMask(dt),pe=dt)},setFunc:function(dt,Sn,en){(Ae!==dt||Fe!==Sn||Se!==en)&&(i.stencilFunc(dt,Sn,en),Ae=dt,Fe=Sn,Se=en)},setOp:function(dt,Sn,en){(ue!==dt||Ve!==Sn||je!==en)&&(i.stencilOp(dt,Sn,en),ue=dt,Ve=Sn,je=en)},setLocked:function(dt){z=dt},setClear:function(dt){bt!==dt&&(i.clearStencil(dt),bt=dt)},reset:function(){z=!1,pe=null,Ae=null,Fe=null,Se=null,ue=null,Ve=null,je=null,bt=null}}}let r=new t,o=new n,l=new s,a=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,y=!1,g=null,m=null,v=null,b=null,_=null,T=null,A=null,P=new xe(0,0,0),I=0,S=!1,x=null,E=null,R=null,L=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=V>=2);let te=null,oe={},fe=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),ze=new Rt().fromArray(fe),ye=new Rt().fromArray(Ie);function de(z,pe,Ae,Fe){let Se=new Uint8Array(4),ue=i.createTexture();i.bindTexture(z,ue),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<Ae;Ve++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(pe+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return ue}let Y={};Y[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ne(i.DEPTH_TEST),o.setFunc(ns),q(!1),Z(bh),ne(i.CULL_FACE),J(mi);function ne(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function me(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function De(z,pe){return u[z]!==pe?(i.bindFramebuffer(z,pe),u[z]=pe,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function k(z,pe){let Ae=f,Fe=!1;if(z){Ae=d.get(pe),Ae===void 0&&(Ae=[],d.set(pe,Ae));let Se=z.textures;if(Ae.length!==Se.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Ve=Se.length;ue<Ve;ue++)Ae[ue]=i.COLOR_ATTACHMENT0+ue;Ae.length=Se.length,Fe=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ae)}function he(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let Me={[Ai]:i.FUNC_ADD,[Xd]:i.FUNC_SUBTRACT,[Yd]:i.FUNC_REVERSE_SUBTRACT};Me[$d]=i.MIN,Me[qd]=i.MAX;let N={[Kd]:i.ZERO,[Zd]:i.ONE,[Jd]:i.SRC_COLOR,[fo]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[Qd]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[po]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[of]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function J(z,pe,Ae,Fe,Se,ue,Ve,je,bt,dt){if(z===mi){y===!0&&(me(i.BLEND),y=!1);return}if(y===!1&&(ne(i.BLEND),y=!0),z!==Wd){if(z!==g||dt!==S){if((m!==Ai||_!==Ai)&&(i.blendEquation(i.FUNC_ADD),m=Ai,_=Ai),dt)switch(z){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fa:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,b=null,T=null,A=null,P.set(0,0,0),I=0,g=z,S=dt}return}Se=Se||pe,ue=ue||Ae,Ve=Ve||Fe,(pe!==m||Se!==_)&&(i.blendEquationSeparate(Me[pe],Me[Se]),m=pe,_=Se),(Ae!==v||Fe!==b||ue!==T||Ve!==A)&&(i.blendFuncSeparate(N[Ae],N[Fe],N[ue],N[Ve]),v=Ae,b=Fe,T=ue,A=Ve),(je.equals(P)===!1||bt!==I)&&(i.blendColor(je.r,je.g,je.b,bt),P.copy(je),I=bt),g=z,S=!1}function Q(z,pe){z.side===Zn?me(i.CULL_FACE):ne(i.CULL_FACE);let Ae=z.side===an;pe&&(Ae=!Ae),q(Ae),z.blending===ts&&z.transparent===!1?J(mi):J(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Fe=z.stencilWrite;l.setTest(Fe),Fe&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ce(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(z){x!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),x=z)}function Z(z){z!==Hd?(ne(i.CULL_FACE),z!==E&&(z===bh?i.cullFace(i.BACK):z===Vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),E=z}function ae(z){z!==R&&(G&&i.lineWidth(z),R=z)}function ce(z,pe,Ae){z?(ne(i.POLYGON_OFFSET_FILL),(L!==pe||U!==Ae)&&(i.polygonOffset(pe,Ae),L=pe,U=Ae)):me(i.POLYGON_OFFSET_FILL)}function ge(z){z?ne(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function Ne(z){z===void 0&&(z=i.TEXTURE0+B-1),te!==z&&(i.activeTexture(z),te=z)}function He(z,pe,Ae){Ae===void 0&&(te===null?Ae=i.TEXTURE0+B-1:Ae=te);let Fe=oe[Ae];Fe===void 0&&(Fe={type:void 0,texture:void 0},oe[Ae]=Fe),(Fe.type!==z||Fe.texture!==pe)&&(te!==Ae&&(i.activeTexture(Ae),te=Ae),i.bindTexture(z,pe||Y[z]),Fe.type=z,Fe.texture=pe)}function w(){let z=oe[te];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function F(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(z){ze.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ze.copy(z))}function $e(z){ye.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ye.copy(z))}function Ge(z,pe){let Ae=c.get(pe);Ae===void 0&&(Ae=new WeakMap,c.set(pe,Ae));let Fe=Ae.get(z);Fe===void 0&&(Fe=i.getUniformBlockIndex(pe,z.name),Ae.set(z,Fe))}function Le(z,pe){let Fe=c.get(pe).get(z);a.get(pe)!==Fe&&(i.uniformBlockBinding(pe,Fe,z.__bindingPointIndex),a.set(pe,Fe))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,oe={},u={},d=new WeakMap,f=[],p=null,y=!1,g=null,m=null,v=null,b=null,_=null,T=null,A=null,P=new xe(0,0,0),I=0,S=!1,x=null,E=null,R=null,L=null,U=null,ze.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ne,disable:me,bindFramebuffer:De,drawBuffers:k,useProgram:he,setBlending:J,setMaterial:Q,setFlipSided:q,setCullFace:Z,setLineWidth:ae,setPolygonOffset:ce,setScissorTest:ge,activeTexture:Ne,bindTexture:He,unbindTexture:w,compressedTexImage2D:M,compressedTexImage3D:C,texImage2D:Pe,texImage3D:le,updateUBOMapping:Ge,uniformBlockBinding:Le,texStorage2D:re,texStorage3D:Ee,texSubImage2D:F,texSubImage3D:j,compressedTexSubImage2D:X,compressedTexSubImage3D:ve,scissor:we,viewport:$e,reset:We}}function L_(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,M){return f?new OffscreenCanvas(w,M):Or("canvas")}function y(w,M,C){let F=1,j=He(w);if((j.width>C||j.height>C)&&(F=C/Math.max(j.width,j.height)),F<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let X=Math.floor(F*j.width),ve=Math.floor(F*j.height);u===void 0&&(u=p(X,ve));let re=M?p(X,ve):u;return re.width=X,re.height=ve,re.getContext("2d").drawImage(w,0,0,X,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+ve+")."),re}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function g(w){return w.generateMipmaps}function m(w){i.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,M,C,F,j=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X=M;if(M===i.RED&&(C===i.FLOAT&&(X=i.R32F),C===i.HALF_FLOAT&&(X=i.R16F),C===i.UNSIGNED_BYTE&&(X=i.R8)),M===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(X=i.R8UI),C===i.UNSIGNED_SHORT&&(X=i.R16UI),C===i.UNSIGNED_INT&&(X=i.R32UI),C===i.BYTE&&(X=i.R8I),C===i.SHORT&&(X=i.R16I),C===i.INT&&(X=i.R32I)),M===i.RG&&(C===i.FLOAT&&(X=i.RG32F),C===i.HALF_FLOAT&&(X=i.RG16F),C===i.UNSIGNED_BYTE&&(X=i.RG8)),M===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(X=i.RG8UI),C===i.UNSIGNED_SHORT&&(X=i.RG16UI),C===i.UNSIGNED_INT&&(X=i.RG32UI),C===i.BYTE&&(X=i.RG8I),C===i.SHORT&&(X=i.RG16I),C===i.INT&&(X=i.RG32I)),M===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(X=i.RGB8UI),C===i.UNSIGNED_SHORT&&(X=i.RGB16UI),C===i.UNSIGNED_INT&&(X=i.RGB32UI),C===i.BYTE&&(X=i.RGB8I),C===i.SHORT&&(X=i.RGB16I),C===i.INT&&(X=i.RGB32I)),M===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),C===i.UNSIGNED_INT&&(X=i.RGBA32UI),C===i.BYTE&&(X=i.RGBA8I),C===i.SHORT&&(X=i.RGBA16I),C===i.INT&&(X=i.RGBA32I)),M===i.RGB&&(C===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),M===i.RGBA){let ve=j?Ur:gt.getTransfer(F);C===i.FLOAT&&(X=i.RGBA32F),C===i.HALF_FLOAT&&(X=i.RGBA16F),C===i.UNSIGNED_BYTE&&(X=ve===wt?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(w,M){let C;return w?M===null||M===Ni||M===sr?C=i.DEPTH24_STENCIL8:M===Gn?C=i.DEPTH32F_STENCIL8:M===nr&&(C=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ni||M===sr?C=i.DEPTH_COMPONENT24:M===Gn?C=i.DEPTH_COMPONENT32F:M===nr&&(C=i.DEPTH_COMPONENT16),C}function T(w,M){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==ln&&w.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function A(w){let M=w.target;M.removeEventListener("dispose",A),I(M),M.isVideoTexture&&h.delete(M)}function P(w){let M=w.target;M.removeEventListener("dispose",P),x(M)}function I(w){let M=n.get(w);if(M.__webglInit===void 0)return;let C=w.source,F=d.get(C);if(F){let j=F[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(w),Object.keys(F).length===0&&d.delete(C)}n.remove(w)}function S(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let C=w.source,F=d.get(C);delete F[M.__cacheKey],o.memory.textures--}function x(w){let M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(M.__webglFramebuffer[F]))for(let j=0;j<M.__webglFramebuffer[F].length;j++)i.deleteFramebuffer(M.__webglFramebuffer[F][j]);else i.deleteFramebuffer(M.__webglFramebuffer[F]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[F])}else{if(Array.isArray(M.__webglFramebuffer))for(let F=0;F<M.__webglFramebuffer.length;F++)i.deleteFramebuffer(M.__webglFramebuffer[F]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let F=0;F<M.__webglColorRenderbuffer.length;F++)M.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[F]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let C=w.textures;for(let F=0,j=C.length;F<j;F++){let X=n.get(C[F]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(C[F])}n.remove(w)}let E=0;function R(){E=0}function L(){let w=E;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),E+=1,w}function U(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function B(w,M){let C=n.get(w);if(w.isVideoTexture&&ge(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&C.__version!==w.version){let F=w.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(C,w,M);return}}else w.isExternalTexture&&(C.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+M)}function G(w,M){let C=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&C.__version!==w.version){Y(C,w,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+M)}function V(w,M){let C=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&C.__version!==w.version){Y(C,w,M);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+M)}function H(w,M){let C=n.get(w);if(w.version>0&&C.__version!==w.version){ne(C,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+M)}let te={[mo]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},oe={[ln]:i.NEAREST,[yf]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},fe={[_f]:i.NEVER,[Tf]:i.ALWAYS,[bf]:i.LESS,[Fh]:i.LEQUAL,[Mf]:i.EQUAL,[Ef]:i.GEQUAL,[wf]:i.GREATER,[Sf]:i.NOTEQUAL};function Ie(w,M){if(M.type===Gn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===cn||M.magFilter===Qo||M.magFilter===ma||M.magFilter===Li||M.minFilter===cn||M.minFilter===Qo||M.minFilter===ma||M.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,te[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,te[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,te[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,oe[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,oe[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ln||M.minFilter!==ma&&M.minFilter!==Li||M.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ze(w,M){let C=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",A));let F=M.source,j=d.get(F);j===void 0&&(j={},d.set(F,j));let X=U(M);if(X!==w.__cacheKey){j[X]===void 0&&(j[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),j[X].usedTimes++;let ve=j[w.__cacheKey];ve!==void 0&&(j[w.__cacheKey].usedTimes--,ve.usedTimes===0&&S(M)),w.__cacheKey=X,w.__webglTexture=j[X].texture}return C}function ye(w,M,C){return Math.floor(Math.floor(w/C)/M)}function de(w,M,C,F){let X=w.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,C,F,M.data);else{X.sort((le,we)=>le.start-we.start);let ve=0;for(let le=1;le<X.length;le++){let we=X[ve],$e=X[le],Ge=we.start+we.count,Le=ye($e.start,M.width,4),We=ye(we.start,M.width,4);$e.start<=Ge+1&&Le===We&&ye($e.start+$e.count-1,M.width,4)===Le?we.count=Math.max(we.count,$e.start+$e.count-we.start):(++ve,X[ve]=$e)}X.length=ve+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let le=0,we=X.length;le<we;le++){let $e=X[le],Ge=Math.floor($e.start/4),Le=Math.ceil($e.count/4),We=Ge%M.width,z=Math.floor(Ge/M.width),pe=Le,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,We,z,pe,Ae,C,F,M.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function Y(w,M,C){let F=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(F=i.TEXTURE_3D);let j=ze(w,M),X=M.source;t.bindTexture(F,w.__webglTexture,i.TEXTURE0+C);let ve=n.get(X);if(X.version!==ve.__version||j===!0){t.activeTexture(i.TEXTURE0+C);let re=gt.getPrimaries(gt.workingColorSpace),Ee=M.colorSpace===yi?null:gt.getPrimaries(M.colorSpace),Pe=M.colorSpace===yi||re===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let le=y(M.image,!1,s.maxTextureSize);le=Ne(M,le);let we=r.convert(M.format,M.colorSpace),$e=r.convert(M.type),Ge=b(M.internalFormat,we,$e,M.colorSpace,M.isVideoTexture);Ie(F,M);let Le,We=M.mipmaps,z=M.isVideoTexture!==!0,pe=ve.__version===void 0||j===!0,Ae=X.dataReady,Fe=T(M,le);if(M.isDepthTexture)Ge=_(M.format===rr,M.type),pe&&(z?t.texStorage2D(i.TEXTURE_2D,1,Ge,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Ge,le.width,le.height,0,we,$e,null));else if(M.isDataTexture)if(We.length>0){z&&pe&&t.texStorage2D(i.TEXTURE_2D,Fe,Ge,We[0].width,We[0].height);for(let Se=0,ue=We.length;Se<ue;Se++)Le=We[Se],z?Ae&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Le.width,Le.height,we,$e,Le.data):t.texImage2D(i.TEXTURE_2D,Se,Ge,Le.width,Le.height,0,we,$e,Le.data);M.generateMipmaps=!1}else z?(pe&&t.texStorage2D(i.TEXTURE_2D,Fe,Ge,le.width,le.height),Ae&&de(M,le,we,$e)):t.texImage2D(i.TEXTURE_2D,0,Ge,le.width,le.height,0,we,$e,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){z&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ge,We[0].width,We[0].height,le.depth);for(let Se=0,ue=We.length;Se<ue;Se++)if(Le=We[Se],M.format!==fn)if(we!==null)if(z){if(Ae)if(M.layerUpdates.size>0){let Ve=Vh(Le.width,Le.height,M.format,M.type);for(let je of M.layerUpdates){let bt=Le.data.subarray(je*Ve/Le.data.BYTES_PER_ELEMENT,(je+1)*Ve/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,je,Le.width,Le.height,1,we,bt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Le.width,Le.height,le.depth,we,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,Ge,Le.width,Le.height,le.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Le.width,Le.height,le.depth,we,$e,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,Ge,Le.width,Le.height,le.depth,0,we,$e,Le.data)}else{z&&pe&&t.texStorage2D(i.TEXTURE_2D,Fe,Ge,We[0].width,We[0].height);for(let Se=0,ue=We.length;Se<ue;Se++)Le=We[Se],M.format!==fn?we!==null?z?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Le.width,Le.height,we,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,Ge,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ae&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Le.width,Le.height,we,$e,Le.data):t.texImage2D(i.TEXTURE_2D,Se,Ge,Le.width,Le.height,0,we,$e,Le.data)}else if(M.isDataArrayTexture)if(z){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ge,le.width,le.height,le.depth),Ae)if(M.layerUpdates.size>0){let Se=Vh(le.width,le.height,M.format,M.type);for(let ue of M.layerUpdates){let Ve=le.data.subarray(ue*Se/le.data.BYTES_PER_ELEMENT,(ue+1)*Se/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,le.width,le.height,1,we,$e,Ve)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,we,$e,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,le.width,le.height,le.depth,0,we,$e,le.data);else if(M.isData3DTexture)z?(pe&&t.texStorage3D(i.TEXTURE_3D,Fe,Ge,le.width,le.height,le.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,we,$e,le.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,le.width,le.height,le.depth,0,we,$e,le.data);else if(M.isFramebufferTexture){if(pe)if(z)t.texStorage2D(i.TEXTURE_2D,Fe,Ge,le.width,le.height);else{let Se=le.width,ue=le.height;for(let Ve=0;Ve<Fe;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,Ge,Se,ue,0,we,$e,null),Se>>=1,ue>>=1}}else if(We.length>0){if(z&&pe){let Se=He(We[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Ge,Se.width,Se.height)}for(let Se=0,ue=We.length;Se<ue;Se++)Le=We[Se],z?Ae&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,we,$e,Le):t.texImage2D(i.TEXTURE_2D,Se,Ge,we,$e,Le);M.generateMipmaps=!1}else if(z){if(pe){let Se=He(le);t.texStorage2D(i.TEXTURE_2D,Fe,Ge,Se.width,Se.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,$e,le)}else t.texImage2D(i.TEXTURE_2D,0,Ge,we,$e,le);g(M)&&m(F),ve.__version=X.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ne(w,M,C){if(M.image.length!==6)return;let F=ze(w,M),j=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+C);let X=n.get(j);if(j.version!==X.__version||F===!0){t.activeTexture(i.TEXTURE0+C);let ve=gt.getPrimaries(gt.workingColorSpace),re=M.colorSpace===yi?null:gt.getPrimaries(M.colorSpace),Ee=M.colorSpace===yi||ve===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Pe=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,we=[];for(let ue=0;ue<6;ue++)!Pe&&!le?we[ue]=y(M.image[ue],!0,s.maxCubemapSize):we[ue]=le?M.image[ue].image:M.image[ue],we[ue]=Ne(M,we[ue]);let $e=we[0],Ge=r.convert(M.format,M.colorSpace),Le=r.convert(M.type),We=b(M.internalFormat,Ge,Le,M.colorSpace),z=M.isVideoTexture!==!0,pe=X.__version===void 0||F===!0,Ae=j.dataReady,Fe=T(M,$e);Ie(i.TEXTURE_CUBE_MAP,M);let Se;if(Pe){z&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,We,$e.width,$e.height);for(let ue=0;ue<6;ue++){Se=we[ue].mipmaps;for(let Ve=0;Ve<Se.length;Ve++){let je=Se[Ve];M.format!==fn?Ge!==null?z?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,0,0,je.width,je.height,Ge,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,We,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,0,0,je.width,je.height,Ge,Le,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve,We,je.width,je.height,0,Ge,Le,je.data)}}}else{if(Se=M.mipmaps,z&&pe){Se.length>0&&Fe++;let ue=He(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,We,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(le){z?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,we[ue].width,we[ue].height,Ge,Le,we[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,We,we[ue].width,we[ue].height,0,Ge,Le,we[ue].data);for(let Ve=0;Ve<Se.length;Ve++){let bt=Se[Ve].image[ue].image;z?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,0,0,bt.width,bt.height,Ge,Le,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,We,bt.width,bt.height,0,Ge,Le,bt.data)}}else{z?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ge,Le,we[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,We,Ge,Le,we[ue]);for(let Ve=0;Ve<Se.length;Ve++){let je=Se[Ve];z?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,0,0,Ge,Le,je.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ve+1,We,Ge,Le,je.image[ue])}}}g(M)&&m(i.TEXTURE_CUBE_MAP),X.__version=j.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function me(w,M,C,F,j,X){let ve=r.convert(C.format,C.colorSpace),re=r.convert(C.type),Ee=b(C.internalFormat,ve,re,C.colorSpace),Pe=n.get(M),le=n.get(C);if(le.__renderTarget=M,!Pe.__hasExternalTextures){let we=Math.max(1,M.width>>X),$e=Math.max(1,M.height>>X);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,X,Ee,we,$e,M.depth,0,ve,re,null):t.texImage2D(j,X,Ee,we,$e,0,ve,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ce(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,j,le.__webglTexture,0,ae(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,j,le.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(w,M,C){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let F=M.depthTexture,j=F&&F.isDepthTexture?F.type:null,X=_(M.stencilBuffer,j),ve=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=ae(M);ce(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,X,M.width,M.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,X,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,X,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,w)}else{let F=M.textures;for(let j=0;j<F.length;j++){let X=F[j],ve=r.convert(X.format,X.colorSpace),re=r.convert(X.type),Ee=b(X.internalFormat,ve,re,X.colorSpace),Pe=ae(M);C&&ce(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ee,M.width,M.height):ce(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function k(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=n.get(M.depthTexture);F.__renderTarget=M,(!F.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);let j=F.__webglTexture,X=ae(M);if(M.depthTexture.format===Hs)ce(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(M.depthTexture.format===rr)ce(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function he(w){let M=n.get(w),C=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let F=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),F){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,F.removeEventListener("dispose",j)};F.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=F}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");let F=w.texture.mipmaps;F&&F.length>0?k(M.__webglFramebuffer[0],w):k(M.__webglFramebuffer,w)}else if(C){M.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[F]),M.__webglDepthbuffer[F]===void 0)M.__webglDepthbuffer[F]=i.createRenderbuffer(),De(M.__webglDepthbuffer[F],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}else{let F=w.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),De(M.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(w,M,C){let F=n.get(w);M!==void 0&&me(F.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&he(w)}function N(w){let M=w.texture,C=n.get(w),F=n.get(M);w.addEventListener("dispose",P);let j=w.textures,X=w.isWebGLCubeRenderTarget===!0,ve=j.length>1;if(ve||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=M.version,o.memory.textures++),X){C.__webglFramebuffer=[];for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0){C.__webglFramebuffer[re]=[];for(let Ee=0;Ee<M.mipmaps.length;Ee++)C.__webglFramebuffer[re][Ee]=i.createFramebuffer()}else C.__webglFramebuffer[re]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){C.__webglFramebuffer=[];for(let re=0;re<M.mipmaps.length;re++)C.__webglFramebuffer[re]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(ve)for(let re=0,Ee=j.length;re<Ee;re++){let Pe=n.get(j[re]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ce(w)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let re=0;re<j.length;re++){let Ee=j[re];C.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[re]);let Pe=r.convert(Ee.format,Ee.colorSpace),le=r.convert(Ee.type),we=b(Ee.internalFormat,Pe,le,Ee.colorSpace,w.isXRRenderTarget===!0),$e=ae(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,we,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,C.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),De(C.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,M);for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)me(C.__webglFramebuffer[re][Ee],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee);else me(C.__webglFramebuffer[re],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let re=0,Ee=j.length;re<Ee;re++){let Pe=j[re],le=n.get(Pe),we=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(we=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,le.__webglTexture),Ie(we,Pe),me(C.__webglFramebuffer,w,Pe,i.COLOR_ATTACHMENT0+re,we,0),g(Pe)&&m(we)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(re=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,F.__webglTexture),Ie(re,M),M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)me(C.__webglFramebuffer[Ee],w,M,i.COLOR_ATTACHMENT0,re,Ee);else me(C.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,re,0);g(M)&&m(re),t.unbindTexture()}w.depthBuffer&&he(w)}function J(w){let M=w.textures;for(let C=0,F=M.length;C<F;C++){let j=M[C];if(g(j)){let X=v(w),ve=n.get(j).__webglTexture;t.bindTexture(X,ve),m(X),t.unbindTexture()}}}let Q=[],q=[];function Z(w){if(w.samples>0){if(ce(w)===!1){let M=w.textures,C=w.width,F=w.height,j=i.COLOR_BUFFER_BIT,X=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(w),re=M.length>1;if(re)for(let Pe=0;Pe<M.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Ee=w.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Pe=0;Pe<M.length;Pe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Pe]);let le=n.get(M[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,C,F,0,0,C,F,j,i.NEAREST),a===!0&&(Q.length=0,q.length=0,Q.push(i.COLOR_ATTACHMENT0+Pe),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Q.push(X),q.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Pe=0;Pe<M.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Pe]);let le=n.get(M[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&a){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ae(w){return Math.min(s.maxSamples,w.samples)}function ce(w){let M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ge(w){let M=o.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function Ne(w,M){let C=w.colorSpace,F=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||C!==is&&C!==yi&&(gt.getTransfer(C)===wt?(F!==fn||j!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),M}function He(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=V,this.setTextureCube=H,this.rebindTextures=Me,this.setupRenderTarget=N,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ce}function N_(i,e){function t(n,s=yi){let r,o=gt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Rh)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===ir)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Dh)return i.RGB;if(n===fn)return i.RGBA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Lh)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===ga||n===ya||n===xa||n===va)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===dl)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pl||n===ml||n===gl||n===yl||n===xl||n===vl||n===_l||n===bl||n===Ml||n===wl||n===Sl||n===El||n===Tl||n===Al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Dl||n===Ll||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:F_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new nu,m={},v=t.getContextAttributes(),b=null,_=null,T=[],A=[],P=new be,I=null,S=new Jt;S.viewport=new Rt;let x=new Jt;x.viewport=new Rt;let E=[S,x],R=new zo,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=T[Y];return ne===void 0&&(ne=new qs,T[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=T[Y];return ne===void 0&&(ne=new qs,T[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=T[Y];return ne===void 0&&(ne=new qs,T[Y]=ne),ne.getHandSpace()};function B(Y){let ne=A.indexOf(Y.inputSource);if(ne===-1)return;let me=T[ne];me!==void 0&&(me.update(Y.inputSource,Y.frame,c||o),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<T.length;Y++){let ne=A[Y];ne!==null&&(A[Y]=null,T[Y].disconnect(ne))}L=null,U=null,g.reset();for(let Y in m)delete m[Y];e.setRenderTarget(b),f=null,d=null,u=null,s=null,_=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,De=null,k=null;v.depth&&(k=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=v.stencil?rr:Hs,De=v.stencil?sr:Ni);let he={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(he),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new $n(d.textureWidth,d.textureHeight,{format:fn,type:zn,depthTexture:new qr(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new $n(f.framebufferWidth,f.framebufferHeight,{format:fn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(Y){for(let ne=0;ne<Y.removed.length;ne++){let me=Y.removed[ne],De=A.indexOf(me);De>=0&&(A[De]=null,T[De].disconnect(me))}for(let ne=0;ne<Y.added.length;ne++){let me=Y.added[ne],De=A.indexOf(me);if(De===-1){for(let he=0;he<T.length;he++)if(he>=A.length){A.push(me),De=he;break}else if(A[he]===null){A[he]=me,De=he;break}if(De===-1)break}let k=T[De];k&&k.connect(me)}}let H=new O,te=new O;function oe(Y,ne,me){H.setFromMatrixPosition(ne.matrixWorld),te.setFromMatrixPosition(me.matrixWorld);let De=H.distanceTo(te),k=ne.projectionMatrix.elements,he=me.projectionMatrix.elements,Me=k[14]/(k[10]-1),N=k[14]/(k[10]+1),J=(k[9]+1)/k[5],Q=(k[9]-1)/k[5],q=(k[8]-1)/k[0],Z=(he[8]+1)/he[0],ae=Me*q,ce=Me*Z,ge=De/(-q+Z),Ne=ge*-q;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ne),Y.translateZ(ge),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),k[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let He=Me+ge,w=N+ge,M=ae-Ne,C=ce+(De-Ne),F=J*N/w*He,j=Q*N/w*He;Y.projectionMatrix.makePerspective(M,C,F,j,He,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function fe(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ne=Y.near,me=Y.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(me=g.depthFar)),R.near=x.near=S.near=ne,R.far=x.far=S.far=me,(L!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,U=R.far),R.layers.mask=Y.layers.mask|6,S.layers.mask=R.layers.mask&3,x.layers.mask=R.layers.mask&5;let De=Y.parent,k=R.cameras;fe(R,De);for(let he=0;he<k.length;he++)fe(k[he],De);k.length===2?oe(R,S,x):R.projectionMatrix.copy(S.projectionMatrix),Ie(Y,R,De)};function Ie(Y,ne,me){me===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(Y){a=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(Y){return m[Y]};let ze=null;function ye(Y,ne){if(h=ne.getViewerPose(c||o),p=ne,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let De=!1;me.length!==R.cameras.length&&(R.cameras.length=0,De=!0);for(let N=0;N<me.length;N++){let J=me[N],Q=null;if(f!==null)Q=f.getViewport(J);else{let Z=u.getViewSubImage(d,J);Q=Z.viewport,N===0&&(e.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(_))}let q=E[N];q===void 0&&(q=new Jt,q.layers.enable(N),q.viewport=new Rt,E[N]=q),q.matrix.fromArray(J.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(J.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Q.x,Q.y,Q.width,Q.height),N===0&&(R.matrix.copy(q.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),De===!0&&R.cameras.push(q)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let N=u.getDepthInformation(me[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(k&&k.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<me.length;N++){let J=me[N].camera;if(J){let Q=m[J];Q||(Q=new Kr,m[J]=Q);let q=u.getCameraImage(J);Q.sourceTexture=q}}}}for(let me=0;me<T.length;me++){let De=A[me],k=T[me];De!==null&&k!==void 0&&k.update(De,ne,c||o)}ze&&ze(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let de=new rp;de.setAnimationLoop(ye),this.setAnimationLoop=function(Y){ze=Y},this.dispose=function(){}}},fs=new Un,U_=new _t;function B_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Oh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?a(g,m,v,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),b=v.envMap,_=v.envMapRotation;b&&(g.envMap.value=b,fs.copy(_),fs.x*=-1,fs.y*=-1,fs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(fs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function a(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O_(i,e,t,n){let s={},r={},o=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function a(v,b){let _=b.program;n.uniformBlockBinding(v,_)}function c(v,b){let _=s[v.id];_===void 0&&(p(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let T=b.program;n.updateUBOMapping(v,T);let A=e.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){let b=u();v.__bindingPointIndex=b;let _=i.createBuffer(),T=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let v=0;v<l;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let b=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,P=_.length;A<P;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,x=I.length;S<x;S++){let E=I[S];if(f(E,A,S,T)===!0){let R=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],U=0;for(let B=0;B<L.length;B++){let G=L[B],V=y(G);typeof G=="number"||typeof G=="boolean"?(E.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,R+U,E.__data)):G.isMatrix3?(E.__data[0]=G.elements[0],E.__data[1]=G.elements[1],E.__data[2]=G.elements[2],E.__data[3]=0,E.__data[4]=G.elements[3],E.__data[5]=G.elements[4],E.__data[6]=G.elements[5],E.__data[7]=0,E.__data[8]=G.elements[6],E.__data[9]=G.elements[7],E.__data[10]=G.elements[8],E.__data[11]=0):(G.toArray(E.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,b,_,T){let A=v.value,P=b+"_"+_;if(T[P]===void 0)return typeof A=="number"||typeof A=="boolean"?T[P]=A:T[P]=A.clone(),!0;{let I=T[P];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return T[P]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function p(v){let b=v.uniforms,_=0,T=16;for(let P=0,I=b.length;P<I;P++){let S=Array.isArray(b[P])?b[P]:[b[P]];for(let x=0,E=S.length;x<E;x++){let R=S[x],L=Array.isArray(R.value)?R.value:[R.value];for(let U=0,B=L.length;U<B;U++){let G=L[U],V=y(G),H=_%T,te=H%V.boundary,oe=H+te;_+=te,oe!==0&&T-oe<V.storage&&(_+=T-oe),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=V.storage}}}let A=_%T;return A>0&&(_+=T-A),v.__size=_,v.__cache={},this}function y(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:a,update:c,dispose:m}}var zl=class{constructor(e={}){let{canvas:t=Af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=vn;let A=0,P=0,I=null,S=-1,x=null,E=new Rt,R=new Rt,L=null,U=new xe(0),B=0,G=t.width,V=t.height,H=1,te=null,oe=null,fe=new Rt(0,0,G,V),Ie=new Rt(0,0,G,V),ze=!1,ye=new Zs,de=!1,Y=!1,ne=new _t,me=new O,De=new Rt,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Me(){return I===null?H:1}let N=n;function J(D,$){return t.getContext(D,$)}try{let D={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Go}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),N===null){let $="webgl2";if(N=J($,D),N===null)throw J($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Q,q,Z,ae,ce,ge,Ne,He,w,M,C,F,j,X,ve,re,Ee,Pe,le,we,$e,Ge,Le,We;function z(){Q=new i1(N),Q.init(),Ge=new N_(N,Q),q=new Zv(N,Q,e,Ge),Z=new D_(N,Q),q.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),ae=new a1(N),ce=new v_,ge=new L_(N,Q,Z,ce,q,Ge,ae),Ne=new jv(_),He=new n1(_),w=new dy(N),Le=new qv(N,w),M=new s1(N,w,ae,Le),C=new l1(N,M,w,ae),le=new o1(N,q,ge),re=new Jv(ce),F=new x_(_,Ne,He,Q,q,Le,re),j=new B_(_,ce),X=new b_,ve=new A_(Q),Pe=new $v(_,Ne,He,Z,C,f,a),Ee=new I_(_,C,q),We=new O_(N,ae,q,Z),we=new Kv(N,Q,ae),$e=new r1(N,Q,ae),ae.programs=F.programs,_.capabilities=q,_.extensions=Q,_.properties=ce,_.renderLists=X,_.shadowMap=Ee,_.state=Z,_.info=ae}z();let pe=new iu(_,N);this.xr=pe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let D=Q.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Q.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(D){D!==void 0&&(H=D,this.setSize(G,V,!1))},this.getSize=function(D){return D.set(G,V)},this.setSize=function(D,$,ie=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=D,V=$,t.width=Math.floor(D*H),t.height=Math.floor($*H),ie===!0&&(t.style.width=D+"px",t.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(G*H,V*H).floor()},this.setDrawingBufferSize=function(D,$,ie){G=D,V=$,H=ie,t.width=Math.floor(D*ie),t.height=Math.floor($*ie),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(E)},this.getViewport=function(D){return D.copy(fe)},this.setViewport=function(D,$,ie,se){D.isVector4?fe.set(D.x,D.y,D.z,D.w):fe.set(D,$,ie,se),Z.viewport(E.copy(fe).multiplyScalar(H).round())},this.getScissor=function(D){return D.copy(Ie)},this.setScissor=function(D,$,ie,se){D.isVector4?Ie.set(D.x,D.y,D.z,D.w):Ie.set(D,$,ie,se),Z.scissor(R.copy(Ie).multiplyScalar(H).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(D){Z.setScissorTest(ze=D)},this.setOpaqueSort=function(D){te=D},this.setTransparentSort=function(D){oe=D},this.getClearColor=function(D){return D.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,ie=!0){let se=0;if(D){let K=!1;if(I!==null){let Te=I.texture.format;K=Te===al||Te===rl||Te===sl}if(K){let Te=I.texture.type,ke=Te===zn||Te===Ni||Te===nr||Te===sr||Te===tl||Te===nl,Xe=Pe.getClearColor(),Be=Pe.getClearAlpha(),Ke=Xe.r,Ze=Xe.g,Ye=Xe.b;ke?(p[0]=Ke,p[1]=Ze,p[2]=Ye,p[3]=Be,N.clearBufferuiv(N.COLOR,0,p)):(y[0]=Ke,y[1]=Ze,y[2]=Ye,y[3]=Be,N.clearBufferiv(N.COLOR,0,y))}else se|=N.COLOR_BUFFER_BIT}$&&(se|=N.DEPTH_BUFFER_BIT),ie&&(se|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Pe.dispose(),X.dispose(),ve.dispose(),ce.dispose(),Ne.dispose(),He.dispose(),C.dispose(),Le.dispose(),We.dispose(),F.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",en),pe.removeEventListener("sessionend",xi),Cn.stop()};function Ae(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let D=ae.autoReset,$=Ee.enabled,ie=Ee.autoUpdate,se=Ee.needsUpdate,K=Ee.type;z(),ae.autoReset=D,Ee.enabled=$,Ee.autoUpdate=ie,Ee.needsUpdate=se,Ee.type=K}function Se(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ue(D){let $=D.target;$.removeEventListener("dispose",ue),Ve($)}function Ve(D){je(D),ce.remove(D)}function je(D){let $=ce.get(D).programs;$!==void 0&&($.forEach(function(ie){F.releaseProgram(ie)}),D.isShaderMaterial&&F.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ie,se,K,Te){$===null&&($=k);let ke=K.isMesh&&K.matrixWorld.determinant()<0,Xe=Ra(D,$,ie,se,K);Z.setMaterial(se,ke);let Be=ie.index,Ke=1;if(se.wireframe===!0){if(Be=M.getWireframeAttribute(ie),Be===void 0)return;Ke=2}let Ze=ie.drawRange,Ye=ie.attributes.position,W=Ze.start*Ke,Re=(Ze.start+Ze.count)*Ke;Te!==null&&(W=Math.max(W,Te.start*Ke),Re=Math.min(Re,(Te.start+Te.count)*Ke)),Be!==null?(W=Math.max(W,0),Re=Math.min(Re,Be.count)):Ye!=null&&(W=Math.max(W,0),Re=Math.min(Re,Ye.count));let qe=Re-W;if(qe<0||qe===1/0)return;Le.setup(K,se,Xe,ie,Be);let Qe,st=we;if(Be!==null&&(Qe=w.get(Be),st=$e,st.setIndex(Qe)),K.isMesh)se.wireframe===!0?(Z.setLineWidth(se.wireframeLinewidth*Me()),st.setMode(N.LINES)):st.setMode(N.TRIANGLES);else if(K.isLine){let Oe=se.linewidth;Oe===void 0&&(Oe=1),Z.setLineWidth(Oe*Me()),K.isLineSegments?st.setMode(N.LINES):K.isLineLoop?st.setMode(N.LINE_LOOP):st.setMode(N.LINE_STRIP)}else K.isPoints?st.setMode(N.POINTS):K.isSprite&&st.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))st.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Oe=K._multiDrawStarts,xt=K._multiDrawCounts,lt=K._multiDrawCount,rt=Be?w.get(Be).bytesPerElement:1,vt=ce.get(se).currentProgram.getUniforms();for(let Et=0;Et<lt;Et++)vt.setValue(N,"_gl_DrawID",Et),st.render(Oe[Et]/rt,xt[Et])}else if(K.isInstancedMesh)st.renderInstances(W,qe,K.count);else if(ie.isInstancedBufferGeometry){let Oe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,xt=Math.min(ie.instanceCount,Oe);st.renderInstances(W,qe,xt)}else st.render(W,qe)};function bt(D,$,ie){D.transparent===!0&&D.side===Zn&&D.forceSinglePass===!1?(D.side=an,D.needsUpdate=!0,vs(D,$,ie),D.side=hi,D.needsUpdate=!0,vs(D,$,ie),D.side=Zn):vs(D,$,ie)}this.compile=function(D,$,ie=null){ie===null&&(ie=D),m=ve.get(ie),m.init($),b.push(m),ie.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),D!==ie&&D.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();let se=new Set;return D.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Te=K.material;if(Te)if(Array.isArray(Te))for(let ke=0;ke<Te.length;ke++){let Xe=Te[ke];bt(Xe,ie,K),se.add(Xe)}else bt(Te,ie,K),se.add(Te)}),m=b.pop(),se},this.compileAsync=function(D,$,ie=null){let se=this.compile(D,$,ie);return new Promise(K=>{function Te(){if(se.forEach(function(ke){ce.get(ke).currentProgram.isReady()&&se.delete(ke)}),se.size===0){K(D);return}setTimeout(Te,10)}Q.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let dt=null;function Sn(D){dt&&dt(D)}function en(){Cn.stop()}function xi(){Cn.start()}let Cn=new rp;Cn.setAnimationLoop(Sn),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(D){dt=D,pe.setAnimationLoop(D),D===null?Cn.stop():Cn.start()},pe.addEventListener("sessionstart",en),pe.addEventListener("sessionend",xi),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera($),$=pe.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,$,I),m=ve.get(D,b.length),m.init($),b.push(m),ne.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ye.setFromProjectionMatrix(ne,kn,$.reversedDepth),Y=this.localClippingEnabled,de=re.init(this.clippingPlanes,Y),g=X.get(D,v.length),g.init(),v.push(g),pe.enabled===!0&&pe.isPresenting===!0){let Te=_.xr.getDepthSensingMesh();Te!==null&&Gi(Te,$,-1/0,_.sortObjects)}Gi(D,$,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(te,oe),he=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,he&&Pe.addToRenderList(g,D),this.info.render.frame++,de===!0&&re.beginShadows();let ie=m.state.shadowsArray;Ee.render(ie,D,$),de===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=g.opaque,K=g.transmissive;if(m.setupLights(),$.isArrayCamera){let Te=$.cameras;if(K.length>0)for(let ke=0,Xe=Te.length;ke<Xe;ke++){let Be=Te[ke];mr(se,K,D,Be)}he&&Pe.render(D);for(let ke=0,Xe=Te.length;ke<Xe;ke++){let Be=Te[ke];Hi(g,D,Be,Be.viewport)}}else K.length>0&&mr(se,K,D,$),he&&Pe.render(D),Hi(g,D,$);I!==null&&P===0&&(ge.updateMultisampleRenderTarget(I),ge.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(_,D,$),Le.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(m=b[b.length-1],de===!0&&re.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Gi(D,$,ie,se){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ie=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ye.intersectsSprite(D)){se&&De.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ne);let ke=C.update(D),Xe=D.material;Xe.visible&&g.push(D,ke,Xe,ie,De.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ye.intersectsObject(D))){let ke=C.update(D),Xe=D.material;if(se&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),De.copy(D.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),De.copy(ke.boundingSphere.center)),De.applyMatrix4(D.matrixWorld).applyMatrix4(ne)),Array.isArray(Xe)){let Be=ke.groups;for(let Ke=0,Ze=Be.length;Ke<Ze;Ke++){let Ye=Be[Ke],W=Xe[Ye.materialIndex];W&&W.visible&&g.push(D,ke,W,ie,De.z,Ye)}}else Xe.visible&&g.push(D,ke,Xe,ie,De.z,null)}}let Te=D.children;for(let ke=0,Xe=Te.length;ke<Xe;ke++)Gi(Te[ke],$,ie,se)}function Hi(D,$,ie,se){let K=D.opaque,Te=D.transmissive,ke=D.transparent;m.setupLightsView(ie),de===!0&&re.setGlobalState(_.clippingPlanes,ie),se&&Z.viewport(E.copy(se)),K.length>0&&Vi(K,$,ie),Te.length>0&&Vi(Te,$,ie),ke.length>0&&Vi(ke,$,ie),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function mr(D,$,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[se.id]===void 0&&(m.state.transmissionRenderTarget[se.id]=new $n(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ir:zn,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Te=m.state.transmissionRenderTarget[se.id],ke=se.viewport||E;Te.setSize(ke.z*_.transmissionResolutionScale,ke.w*_.transmissionResolutionScale);let Xe=_.getRenderTarget(),Be=_.getActiveCubeFace(),Ke=_.getActiveMipmapLevel();_.setRenderTarget(Te),_.getClearColor(U),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),he&&Pe.render(ie);let Ze=_.toneMapping;_.toneMapping=gi;let Ye=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),m.setupLightsView(se),de===!0&&re.setGlobalState(_.clippingPlanes,se),Vi(D,ie,se),ge.updateMultisampleRenderTarget(Te),ge.updateRenderTargetMipmap(Te),Q.has("WEBGL_multisampled_render_to_texture")===!1){let W=!1;for(let Re=0,qe=$.length;Re<qe;Re++){let Qe=$[Re],st=Qe.object,Oe=Qe.geometry,xt=Qe.material,lt=Qe.group;if(xt.side===Zn&&st.layers.test(se.layers)){let rt=xt.side;xt.side=an,xt.needsUpdate=!0,gr(st,ie,se,Oe,xt,lt),xt.side=rt,xt.needsUpdate=!0,W=!0}}W===!0&&(ge.updateMultisampleRenderTarget(Te),ge.updateRenderTargetMipmap(Te))}_.setRenderTarget(Xe,Be,Ke),_.setClearColor(U,B),Ye!==void 0&&(se.viewport=Ye),_.toneMapping=Ze}function Vi(D,$,ie){let se=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Te=D.length;K<Te;K++){let ke=D[K],Xe=ke.object,Be=ke.geometry,Ke=ke.group,Ze=ke.material;Ze.allowOverride===!0&&se!==null&&(Ze=se),Xe.layers.test(ie.layers)&&gr(Xe,$,ie,Be,Ze,Ke)}}function gr(D,$,ie,se,K,Te){D.onBeforeRender(_,$,ie,se,K,Te),D.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),K.onBeforeRender(_,$,ie,se,D,Te),K.transparent===!0&&K.side===Zn&&K.forceSinglePass===!1?(K.side=an,K.needsUpdate=!0,_.renderBufferDirect(ie,$,se,K,D,Te),K.side=hi,K.needsUpdate=!0,_.renderBufferDirect(ie,$,se,K,D,Te),K.side=Zn):_.renderBufferDirect(ie,$,se,K,D,Te),D.onAfterRender(_,$,ie,se,K,Te)}function vs(D,$,ie){$.isScene!==!0&&($=k);let se=ce.get(D),K=m.state.lights,Te=m.state.shadowsArray,ke=K.state.version,Xe=F.getParameters(D,K.state,Te,$,ie),Be=F.getProgramCacheKey(Xe),Ke=se.programs;se.environment=D.isMeshStandardMaterial?$.environment:null,se.fog=$.fog,se.envMap=(D.isMeshStandardMaterial?He:Ne).get(D.envMap||se.environment),se.envMapRotation=se.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,Ke===void 0&&(D.addEventListener("dispose",ue),Ke=new Map,se.programs=Ke);let Ze=Ke.get(Be);if(Ze!==void 0){if(se.currentProgram===Ze&&se.lightsStateVersion===ke)return yr(D,Xe),Ze}else Xe.uniforms=F.getUniforms(D),D.onBeforeCompile(Xe,_),Ze=F.acquireProgram(Xe,Be),Ke.set(Be,Ze),se.uniforms=Xe.uniforms;let Ye=se.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ye.clippingPlanes=re.uniform),yr(D,Xe),se.needsLights=vi(D),se.lightsStateVersion=ke,se.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.lightProbe.value=K.state.probe,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.directionalShadowMap.value=K.state.directionalShadowMap,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotShadowMap.value=K.state.spotShadowMap,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMap.value=K.state.pointShadowMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),se.currentProgram=Ze,se.uniformsList=null,Ze}function Vn(D){if(D.uniformsList===null){let $=D.currentProgram.getUniforms();D.uniformsList=cr.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function yr(D,$){let ie=ce.get(D);ie.outputColorSpace=$.outputColorSpace,ie.batching=$.batching,ie.batchingColor=$.batchingColor,ie.instancing=$.instancing,ie.instancingColor=$.instancingColor,ie.instancingMorph=$.instancingMorph,ie.skinning=$.skinning,ie.morphTargets=$.morphTargets,ie.morphNormals=$.morphNormals,ie.morphColors=$.morphColors,ie.morphTargetsCount=$.morphTargetsCount,ie.numClippingPlanes=$.numClippingPlanes,ie.numIntersection=$.numClipIntersection,ie.vertexAlphas=$.vertexAlphas,ie.vertexTangents=$.vertexTangents,ie.toneMapping=$.toneMapping}function Ra(D,$,ie,se,K){$.isScene!==!0&&($=k),ge.resetTextureUnits();let Te=$.fog,ke=se.isMeshStandardMaterial?$.environment:null,Xe=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:is,Be=(se.isMeshStandardMaterial?He:Ne).get(se.envMap||ke),Ke=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ze=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ye=!!ie.morphAttributes.position,W=!!ie.morphAttributes.normal,Re=!!ie.morphAttributes.color,qe=gi;se.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(qe=_.toneMapping);let Qe=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,st=Qe!==void 0?Qe.length:0,Oe=ce.get(se),xt=m.state.lights;if(de===!0&&(Y===!0||D!==x)){let ut=D===x&&se.id===S;re.setState(se,D,ut)}let lt=!1;se.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==xt.state.version||Oe.outputColorSpace!==Xe||K.isBatchedMesh&&Oe.batching===!1||!K.isBatchedMesh&&Oe.batching===!0||K.isBatchedMesh&&Oe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Oe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Oe.instancing===!1||!K.isInstancedMesh&&Oe.instancing===!0||K.isSkinnedMesh&&Oe.skinning===!1||!K.isSkinnedMesh&&Oe.skinning===!0||K.isInstancedMesh&&Oe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Oe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Oe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Oe.instancingMorph===!1&&K.morphTexture!==null||Oe.envMap!==Be||se.fog===!0&&Oe.fog!==Te||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==re.numPlanes||Oe.numIntersection!==re.numIntersection)||Oe.vertexAlphas!==Ke||Oe.vertexTangents!==Ze||Oe.morphTargets!==Ye||Oe.morphNormals!==W||Oe.morphColors!==Re||Oe.toneMapping!==qe||Oe.morphTargetsCount!==st)&&(lt=!0):(lt=!0,Oe.__version=se.version);let rt=Oe.currentProgram;lt===!0&&(rt=vs(se,$,K));let vt=!1,Et=!1,on=!1,Mt=rt.getUniforms(),ft=Oe.uniforms;if(Z.useProgram(rt.program)&&(vt=!0,Et=!0,on=!0),se.id!==S&&(S=se.id,Et=!0),vt||x!==D){Z.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Mt.setValue(N,"projectionMatrix",D.projectionMatrix),Mt.setValue(N,"viewMatrix",D.matrixWorldInverse);let $t=Mt.map.cameraPosition;$t!==void 0&&$t.setValue(N,me.setFromMatrixPosition(D.matrixWorld)),q.logarithmicDepthBuffer&&Mt.setValue(N,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Mt.setValue(N,"isOrthographic",D.isOrthographicCamera===!0),x!==D&&(x=D,Et=!0,on=!0)}if(K.isSkinnedMesh){Mt.setOptional(N,K,"bindMatrix"),Mt.setOptional(N,K,"bindMatrixInverse");let ut=K.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Mt.setValue(N,"boneTexture",ut.boneTexture,ge))}K.isBatchedMesh&&(Mt.setOptional(N,K,"batchingTexture"),Mt.setValue(N,"batchingTexture",K._matricesTexture,ge),Mt.setOptional(N,K,"batchingIdTexture"),Mt.setValue(N,"batchingIdTexture",K._indirectTexture,ge),Mt.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&Mt.setValue(N,"batchingColorTexture",K._colorsTexture,ge));let mt=ie.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0)&&le.update(K,ie,rt),(Et||Oe.receiveShadow!==K.receiveShadow)&&(Oe.receiveShadow=K.receiveShadow,Mt.setValue(N,"receiveShadow",K.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(ft.envMap.value=Be,ft.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&$.environment!==null&&(ft.envMapIntensity.value=$.environmentIntensity),Et&&(Mt.setValue(N,"toneMappingExposure",_.toneMappingExposure),Oe.needsLights&&Ca(ft,on),Te&&se.fog===!0&&j.refreshFogUniforms(ft,Te),j.refreshMaterialUniforms(ft,se,H,V,m.state.transmissionRenderTarget[D.id]),cr.upload(N,Vn(Oe),ft,ge)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(cr.upload(N,Vn(Oe),ft,ge),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Mt.setValue(N,"center",K.center),Mt.setValue(N,"modelViewMatrix",K.modelViewMatrix),Mt.setValue(N,"normalMatrix",K.normalMatrix),Mt.setValue(N,"modelMatrix",K.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let ut=se.uniformsGroups;for(let $t=0,En=ut.length;$t<En;$t++){let Wn=ut[$t];We.update(Wn,rt),We.bind(Wn,rt)}}return rt}function Ca(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function vi(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,$,ie){let se=ce.get(D);se.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),ce.get(D.texture).__webglTexture=$,ce.get(D.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ie,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){let ie=ce.get(D);ie.__webglFramebuffer=$,ie.__useDefaultFramebuffer=$===void 0};let Ia=N.createFramebuffer();this.setRenderTarget=function(D,$=0,ie=0){I=D,A=$,P=ie;let se=!0,K=null,Te=!1,ke=!1;if(D){let Be=ce.get(D);if(Be.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(N.FRAMEBUFFER,null),se=!1;else if(Be.__webglFramebuffer===void 0)ge.setupRenderTarget(D);else if(Be.__hasExternalTextures)ge.rebindTextures(D,ce.get(D.texture).__webglTexture,ce.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ye=D.depthTexture;if(Be.__boundDepthTexture!==Ye){if(Ye!==null&&ce.has(Ye)&&(D.width!==Ye.image.width||D.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(D)}}let Ke=D.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(ke=!0);let Ze=ce.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ze[$])?K=Ze[$][ie]:K=Ze[$],Te=!0):D.samples>0&&ge.useMultisampledRTT(D)===!1?K=ce.get(D).__webglMultisampledFramebuffer:Array.isArray(Ze)?K=Ze[ie]:K=Ze,E.copy(D.viewport),R.copy(D.scissor),L=D.scissorTest}else E.copy(fe).multiplyScalar(H).floor(),R.copy(Ie).multiplyScalar(H).floor(),L=ze;if(ie!==0&&(K=Ia),Z.bindFramebuffer(N.FRAMEBUFFER,K)&&se&&Z.drawBuffers(D,K),Z.viewport(E),Z.scissor(R),Z.setScissorTest(L),Te){let Be=ce.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+$,Be.__webglTexture,ie)}else if(ke){let Be=$;for(let Ke=0;Ke<D.textures.length;Ke++){let Ze=ce.get(D.textures[Ke]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ke,Ze.__webglTexture,ie,Be)}}else if(D!==null&&ie!==0){let Be=ce.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Be.__webglTexture,ie)}S=-1},this.readRenderTargetPixels=function(D,$,ie,se,K,Te,ke,Xe=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ce.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0&&(Be=Be[ke]),Be){Z.bindFramebuffer(N.FRAMEBUFFER,Be);try{let Ke=D.textures[Xe],Ze=Ke.format,Ye=Ke.type;if(!q.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-se&&ie>=0&&ie<=D.height-K&&(D.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Xe),N.readPixels($,ie,se,K,Ge.convert(Ze),Ge.convert(Ye),Te))}finally{let Ke=I!==null?ce.get(I).__webglFramebuffer:null;Z.bindFramebuffer(N.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(D,$,ie,se,K,Te,ke,Xe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ce.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0&&(Be=Be[ke]),Be)if($>=0&&$<=D.width-se&&ie>=0&&ie<=D.height-K){Z.bindFramebuffer(N.FRAMEBUFFER,Be);let Ke=D.textures[Xe],Ze=Ke.format,Ye=Ke.type;if(!q.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let W=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,W),N.bufferData(N.PIXEL_PACK_BUFFER,Te.byteLength,N.STREAM_READ),D.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Xe),N.readPixels($,ie,se,K,Ge.convert(Ze),Ge.convert(Ye),0);let Re=I!==null?ce.get(I).__webglFramebuffer:null;Z.bindFramebuffer(N.FRAMEBUFFER,Re);let qe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Rf(N,qe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,W),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Te),N.deleteBuffer(W),N.deleteSync(qe),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,ie=0){let se=Math.pow(2,-ie),K=Math.floor(D.image.width*se),Te=Math.floor(D.image.height*se),ke=$!==null?$.x:0,Xe=$!==null?$.y:0;ge.setTexture2D(D,0),N.copyTexSubImage2D(N.TEXTURE_2D,ie,0,0,ke,Xe,K,Te),Z.unbindTexture()};let Wi=N.createFramebuffer(),xr=N.createFramebuffer();this.copyTextureToTexture=function(D,$,ie=null,se=null,K=0,Te=null){Te===null&&(K!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=K,K=0):Te=0);let ke,Xe,Be,Ke,Ze,Ye,W,Re,qe,Qe=D.isCompressedTexture?D.mipmaps[Te]:D.image;if(ie!==null)ke=ie.max.x-ie.min.x,Xe=ie.max.y-ie.min.y,Be=ie.isBox3?ie.max.z-ie.min.z:1,Ke=ie.min.x,Ze=ie.min.y,Ye=ie.isBox3?ie.min.z:0;else{let mt=Math.pow(2,-K);ke=Math.floor(Qe.width*mt),Xe=Math.floor(Qe.height*mt),D.isDataArrayTexture?Be=Qe.depth:D.isData3DTexture?Be=Math.floor(Qe.depth*mt):Be=1,Ke=0,Ze=0,Ye=0}se!==null?(W=se.x,Re=se.y,qe=se.z):(W=0,Re=0,qe=0);let st=Ge.convert($.format),Oe=Ge.convert($.type),xt;$.isData3DTexture?(ge.setTexture3D($,0),xt=N.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ge.setTexture2DArray($,0),xt=N.TEXTURE_2D_ARRAY):(ge.setTexture2D($,0),xt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment);let lt=N.getParameter(N.UNPACK_ROW_LENGTH),rt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),vt=N.getParameter(N.UNPACK_SKIP_PIXELS),Et=N.getParameter(N.UNPACK_SKIP_ROWS),on=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Qe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Qe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ke),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);let Mt=D.isDataArrayTexture||D.isData3DTexture,ft=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){let mt=ce.get(D),ut=ce.get($),$t=ce.get(mt.__renderTarget),En=ce.get(ut.__renderTarget);Z.bindFramebuffer(N.READ_FRAMEBUFFER,$t.__webglFramebuffer),Z.bindFramebuffer(N.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let Wn=0;Wn<Be;Wn++)Mt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.get(D).__webglTexture,K,Ye+Wn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ce.get($).__webglTexture,Te,qe+Wn)),N.blitFramebuffer(Ke,Ze,ke,Xe,W,Re,ke,Xe,N.DEPTH_BUFFER_BIT,N.NEAREST);Z.bindFramebuffer(N.READ_FRAMEBUFFER,null),Z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||D.isRenderTargetTexture||ce.has(D)){let mt=ce.get(D),ut=ce.get($);Z.bindFramebuffer(N.READ_FRAMEBUFFER,Wi),Z.bindFramebuffer(N.DRAW_FRAMEBUFFER,xr);for(let $t=0;$t<Be;$t++)Mt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mt.__webglTexture,K,Ye+$t):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,K),ft?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ut.__webglTexture,Te,qe+$t):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,Te),K!==0?N.blitFramebuffer(Ke,Ze,ke,Xe,W,Re,ke,Xe,N.COLOR_BUFFER_BIT,N.NEAREST):ft?N.copyTexSubImage3D(xt,Te,W,Re,qe+$t,Ke,Ze,ke,Xe):N.copyTexSubImage2D(xt,Te,W,Re,Ke,Ze,ke,Xe);Z.bindFramebuffer(N.READ_FRAMEBUFFER,null),Z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ft?D.isDataTexture||D.isData3DTexture?N.texSubImage3D(xt,Te,W,Re,qe,ke,Xe,Be,st,Oe,Qe.data):$.isCompressedArrayTexture?N.compressedTexSubImage3D(xt,Te,W,Re,qe,ke,Xe,Be,st,Qe.data):N.texSubImage3D(xt,Te,W,Re,qe,ke,Xe,Be,st,Oe,Qe):D.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Te,W,Re,ke,Xe,st,Oe,Qe.data):D.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Te,W,Re,Qe.width,Qe.height,st,Qe.data):N.texSubImage2D(N.TEXTURE_2D,Te,W,Re,ke,Xe,st,Oe,Qe);N.pixelStorei(N.UNPACK_ROW_LENGTH,lt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,rt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Et),N.pixelStorei(N.UNPACK_SKIP_IMAGES,on),Te===0&&$.generateMipmaps&&N.generateMipmap(xt),Z.unbindTexture()},this.initRenderTarget=function(D){ce.get(D).__webglFramebuffer===void 0&&ge.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ge.setTextureCube(D,0):D.isData3DTexture?ge.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ge.setTexture2DArray(D,0):ge.setTexture2D(D,0),Z.unbindTexture()},this.resetState=function(){A=0,P=0,I=null,Z.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var ru=111.32*Math.cos(-26.65*Math.PI/180),au=110.9;function ht(i,e){return[(i-133.35)*ru,-(e- -26.65)*au]}function ur(i,e){let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)}function hp(i){let e=i.grid;return{...e,lon1:e.lon0+e.step*(e.nx-1),lat1:e.lat0-e.step*(e.ny-1),elev:ur(i.elev,Int16Array),mask:ur(i.mask,Uint8Array),state:ur(i.state,Uint8Array),rain:ur(i.rain,Uint8Array),coastKm:ur(i.coastKm,Uint8Array),seaKm:ur(i.seaKm,Uint8Array),states:i.states,borders:i.borders,places:i.places,sites:i.sites,landmarks:i.landmarks,lakes:i.lakes,rivers:i.rivers,sources:i.sources}}function Fi(i,e){let t=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function z_(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),l=r*r*(3-2*r),a=Fi(t,n),c=Fi(t+1,n),h=Fi(t,n+1),u=Fi(t+1,n+1);return a+(c-a)*o+(h-a)*l+(a-c-h+u)*o*l}function ki(i,e,t=4){let n=0,s=.5,r=1,o=0;for(let l=0;l<t;l++)n+=s*z_(i*r,e*r),o+=s,s*=.5,r*=2.03;return n/o*2-1}function Gt(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Vt=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function up(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let o=t[s][0],l=t[s][1],a=t[r][0],c=t[r][1];l>e!=c>e&&i<(a-o)*(e-l)/(c-l)+o&&(n=!n)}return n}var et={desert:0,scrub:1,farm:2,bush:3,tropical:4,alpine:5,coast:6,urban:7},Hl=8,G_={metropolis:34,capital:20,city:9,town:4,village:2};function dp(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function ou(i){return typeof window>"u"?null:i==="sa3"?window.OZ_REGIONS_SA3||window.OZ_REGIONS||null:i==="abs"&&window.OZ_REGIONS||null}function lu(i){let e=dp(i.region);return i.idBytes===2?new Uint16Array(e.buffer):e}var Vl=class{constructor(e){this.G=e;let{nx:t,ny:n}=e;this.N=t*n,this.lon=new Float32Array(this.N),this.lat=new Float32Array(this.N),this.X=new Float32Array(this.N),this.Z=new Float32Array(this.N),this.Y=new Float32Array(this.N);for(let a=0;a<n;a++)for(let c=0;c<t;c++){let h=a*t+c,u=e.lon0+c*e.step,d=e.lat0-a*e.step;this.lon[h]=u,this.lat[h]=d;let[f,p]=ht(u,d);this.X[h]=f,this.Z[h]=p}let[s,r]=ht(e.lon0,e.lat0),[o,l]=ht(e.lon1,e.lat1);this.x0=s,this.z0=r,this.dx=(o-s)/(t-1),this.dz=(l-r)/(n-1),this.bounds={x0:s,z0:r,x1:o,z1:l},this.weights=new Float32Array(this.N*Hl),this.lakeType=new Uint8Array(this.N),this.noise=new Float32Array(this.N),this.noise2=new Float32Array(this.N);for(let a=0;a<this.N;a++)this.noise[a]=ki(this.lon[a]*.9,this.lat[a]*.9,4),this.noise2[a]=ki(this.lon[a]*7.3+50,this.lat[a]*7.3,2);this._lakes(),this._borderDistance(),this._buildGeometry()}_lakes(){let e=this.G,{nx:t}=e;for(let n of e.lakes||[]){let s=n.ring,r=1e9,o=-1e9,l=1e9,a=-1e9;for(let[p,y]of s)r=Math.min(r,p),o=Math.max(o,p),l=Math.min(l,y),a=Math.max(a,y);let c=Math.max(0,Math.floor((r-e.lon0)/e.step)),h=Math.min(t-1,Math.ceil((o-e.lon0)/e.step)),u=Math.max(0,Math.floor((e.lat0-a)/e.step)),d=Math.min(e.ny-1,Math.ceil((e.lat0-l)/e.step)),f=!1;for(let p=u;p<=d;p++)for(let y=c;y<=h;y++){let g=p*t+y;up(this.lon[g],this.lat[g],s)&&(this.lakeType[g]=9,e.rain[g]<70&&(f=!0))}for(let p=u;p<=d;p++)for(let y=c;y<=h;y++){let g=p*t+y;this.lakeType[g]===9&&(this.lakeType[g]=f?1:2)}}}_borderDistance(e=null){let t=this.G,{nx:n,ny:s}=t,r=this.N,o=new Float32Array(r).fill(1e6),l=e||t.state,a=t.mask;for(let d=1;d<s-1;d++)for(let f=1;f<n-1;f++){let p=d*n+f;if(a[p]<128)continue;let y=l[p];(a[p+1]>=128&&l[p+1]!==y||a[p-1]>=128&&l[p-1]!==y||a[p+n]>=128&&l[p+n]!==y||a[p-n]>=128&&l[p-n]!==y)&&(o[p]=0)}let c=Math.abs(this.dx),h=Math.abs(this.dz),u=Math.hypot(c,h);for(let d=1;d<s;d++)for(let f=1;f<n-1;f++){let p=d*n+f;o[p]=Math.min(o[p],o[p-1]+c,o[p-n]+h,o[p-n-1]+u,o[p-n+1]+u)}for(let d=s-2;d>=0;d--)for(let f=n-2;f>0;f--){let p=d*n+f;o[p]=Math.min(o[p],o[p+1]+c,o[p+n]+h,o[p+n+1]+u,o[p+n-1]+u)}if(e)return o;this.borderKm=o}_regions(e){let t=this.G,n=e.terrain,s=[n.regions,n.regionSpacingKm,n.regionSource].join();if(this._regKey===s)return;if(this._regKey=s,!n.regions){this.regionKm=new Float32Array(this.N).fill(1e6);return}let r=ou(n.regionSource);if(r){if(this._absCache=this._absCache||{},!this._absCache[n.regionSource]){let u=new Float32Array(this.N),d=new Int16Array(dp(r.field).buffer);for(let f=0;f<this.N;f++)u[f]=d[f]/10;this._absCache[n.regionSource]={km:u,rid:lu(r),names:r.names}}let h=this._absCache[n.regionSource];this.regionKm=h.km,this.regionIds=h.rid,this.regionNames=h.names,this.regionCount=r.names.length;return}this.regionIds=null;let o=[];for(let h of t.places||[]){let[u,d]=ht(h.lon,h.lat),f=this.indexAt(u,d);f>=0&&t.mask[f]>100&&o.push({x:u,z:d,s:t.state[f]})}let l=n.regionSpacingKm,a=this.bounds;for(let h=a.z0;h<a.z1;h+=l)for(let u=a.x0;u<a.x1;u+=l){let d=u+(Fi(Math.round(u),Math.round(h))-.5)*l*.7,f=h+(Fi(Math.round(h),Math.round(u)+3)-.5)*l*.7,p=this.indexAt(d,f);p<0||t.mask[p]<200||o.some(y=>Math.hypot(y.x-d,y.z-f)<l*.75)||o.push({x:d,z:f,s:t.state[p]})}if(!this.noiseB){this.noiseB=new Float32Array(this.N),this.wob=new Float32Array(this.N*2);for(let h=0;h<this.N;h++)this.noiseB[h]=ki(this.lon[h]*.9+31,this.lat[h]*.9-7,3),this.wob[h*2]=ki(this.lon[h]*3.1+11,this.lat[h]*3.1,2),this.wob[h*2+1]=ki(this.lon[h]*3.1,this.lat[h]*3.1+19,2)}let c=new Float32Array(this.N).fill(1e6);for(let h=0;h<this.N;h++){if(t.mask[h]<40)continue;let u=t.state[h],d=this.X[h]+this.noise[h]*l*.09+this.wob[h*2]*4,f=this.Z[h]+this.noiseB[h]*l*.09+this.wob[h*2+1]*4,p=1e12,y=1e12,g=-1,m=-1;for(let v=0;v<o.length;v++){let b=o[v];if(b.s!==u)continue;let _=(b.x-d)**2+(b.z-f)**2;_<p?(y=p,m=g,p=_,g=v):_<y&&(y=_,m=v)}if(m>=0){let v=o[g],b=o[m];c[h]=(y-p)/(2*Math.hypot(v.x-b.x,v.z-b.z))*(g<m?1:-1)}}this.regionCount=o.length,this.regionKm=c}_stateKm(){if(this.stateKm)return this.stateKm;let e=[];for(let n of this.G.borders||[])for(let s=0;s<n.length-1;s++){let[r,o]=ht(n[s][0],n[s][1]),[l,a]=ht(n[s+1][0],n[s+1][1]);e.push([r,o,l,a,Math.min(r,l),Math.max(r,l),Math.min(o,a),Math.max(o,a)])}let t=new Float32Array(this.N);for(let n=0;n<this.N;n++){let s=this.borderKm[n];if(s>45||this.G.mask[n]<40){t[n]=s;continue}let r=this.X[n],o=this.Z[n],l=1e9;for(let a of e){if(r<a[4]-50||r>a[5]+50||o<a[6]-50||o>a[7]+50)continue;let c=a[2]-a[0],h=a[3]-a[1],u=c*c+h*h||1,d=Math.max(0,Math.min(1,((r-a[0])*c+(o-a[1])*h)/u)),f=Math.hypot(r-a[0]-c*d,o-a[1]-h*d);f<l&&(l=f)}t[n]=Math.min(l,s+6)}return this.stateKm=t,t}_buildGeometry(){let{nx:e,ny:t}=this.G,n=new Tt;this.pos=new Float32Array(this.N*3),this.col=new Float32Array(this.N*3);for(let o=0;o<this.N;o++)this.pos[o*3]=this.X[o],this.pos[o*3+2]=this.Z[o];let s=new Uint32Array((e-1)*(t-1)*6),r=0;for(let o=0;o<t-1;o++)for(let l=0;l<e-1;l++){let a=o*e+l,c=a+1,h=a+e,u=h+1;l+o&1?(s[r++]=a,s[r++]=h,s[r++]=c,s[r++]=c,s[r++]=h,s[r++]=u):(s[r++]=a,s[r++]=h,s[r++]=u,s[r++]=a,s[r++]=u,s[r++]=c)}n.setIndex(new it(s,1)),n.setAttribute("position",new it(this.pos,3)),n.setAttribute("color",new it(this.col,3)),this.geometry=n,this.aFarm=new Float32Array(this.N),this.aDesert=new Float32Array(this.N),this.aUrban=new Float32Array(this.N),n.setAttribute("aUrban",new it(this.aUrban,1)),this.aGroove=new Float32Array(this.N).fill(1e4),this.aStateD=new Float32Array(this.N).fill(1e4),n.setAttribute("aGroove",new it(this.aGroove,1)),n.setAttribute("aStateD",new it(this.aStateD,1)),n.setAttribute("aFarm",new it(this.aFarm,1)),n.setAttribute("aDesert",new it(this.aDesert,1)),this.material=new Lt({vertexColors:!0,roughness:.95,metalness:0}),this.uniforms={uPatch:{value:.5},uPatchKm:{value:20},uDune:{value:.5},uCamDist:{value:1e3},uNight:{value:0},uGrain:{value:0},uGW:{value:0},uGDark:{value:0},uEarth:{value:new xe("#4a3a28")}},this.material.onBeforeCompile=o=>{Object.assign(o.uniforms,this.uniforms),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aFarm; attribute float aDesert; attribute float aUrban; attribute float aGroove; attribute float aStateD; varying float vGroove; varying float vStateD; varying float vFarm; varying float vDesert; varying float vUrban; varying vec3 vWP;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vFarm = aFarm; vDesert = aDesert; vUrban = aUrban; vGroove = aGroove; vStateD = aStateD; vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uPatch, uPatchKm, uDune, uCamDist, uNight, uGrain, uGW, uGDark; uniform vec3 uEarth; varying float vGroove; varying float vStateD; varying float vFarm; varying float vDesert; varying float vUrban; varying vec3 vWP;
          float th(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float tn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
            return mix(mix(th(i),th(i+vec2(1,0)),u.x), mix(th(i+vec2(0,1)),th(i+vec2(1,1)),u.x), u.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
          {
            float far = 1.0 - smoothstep(900.0, 2600.0, uCamDist);
            // paddock patchwork: rotated field grid, a new angle every ~150 km
            vec2 big = floor(vWP.xz / 150.0);
            float ang = th(big) * 1.2 - 0.6;
            mat2 R = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
            vec2 q = R * vWP.xz / uPatchKm;
            q.x += floor(q.y) * 0.37;
            vec2 cell = floor(q), f = fract(q);
            float h = th(cell + big * 7.0);
            vec3 tint = mix(vec3(1.13, 1.06, 0.80), vec3(0.80, 1.02, 0.78), h);
            if (h > 0.8) tint = vec3(0.95, 0.85, 0.7);
            float edge = smoothstep(0.0, 0.05, min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)));
            float pk = vFarm * uPatch * (1.0 - smoothstep(350.0, 1100.0, uCamDist));
            diffuseColor.rgb *= mix(vec3(1.0), tint * mix(0.86, 1.0, edge), pk);
            // painted-ground grain: golden grass and green swales at two scales (Vassalia look)
            if (uGrain > 0.0) {
              float g1 = tn(vWP.xz * 0.35), g2 = tn(vWP.xz * 1.9 + 17.0), sw = smoothstep(0.55, 0.8, tn(vWP.xz * 0.08 + 5.0));
              float nearF = 1.0 - smoothstep(300.0, 1400.0, uCamDist);
              diffuseColor.rgb *= 1.0 + ((g1 - 0.5) * 0.7 + (g2 - 0.5) * 0.5) * uGrain * (0.4 + 0.6 * nearF);
              diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 1.04, 0.8), sw * uGrain * 2.2 * (1.0 - vDesert));
            }
            // carved grooves between territories: a dark earthen core with a light bevelled lip (Vassalia look)
            if (uGDark > 0.0) {
              float w = uGW * clamp(uCamDist / 1500.0, 0.5, 3.5), gv = abs(vGroove), aa = max(fwidth(gv), 0.01);
              float core = 1.0 - smoothstep(w * 0.26 - aa, w * 0.26 + aa, gv);
              float awS = max(fwidth(vStateD), 0.01);
              float coreS = 1.0 - smoothstep(w * 0.45 - awS, w * 0.45 + awS, vStateD);
              float md = min(gv, vStateD); float lip = smoothstep(w * 0.28, w * 0.38, md) * (1.0 - smoothstep(w * 0.38, w * 0.8, md));
              diffuseColor.rgb = mix(diffuseColor.rgb, uEarth, max(core, coreS) * uGDark);
              diffuseColor.rgb *= 1.0 + lip * 0.12 * uGDark;
            }
            // desert dune streaks (NW-SE), warped by noise
            vec2 dd = vWP.xz;
            float ph = dot(dd, normalize(vec2(0.8, 0.6))) / 1.3 + tn(dd / 25.0) * 8.0;
            float dune = smoothstep(0.55, 1.0, sin(ph) * 0.5 + 0.5);
            diffuseColor.rgb *= 1.0 + (dune - 0.4) * 0.3 * uDune * vDesert * (1.0 - smoothstep(180.0, 550.0, uCamDist));
          }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          {
            float sp = tn(vWP.xz * 1.7) * tn(vWP.xz * 0.31);
            totalEmissiveRadiance += vec3(1.0, 0.68, 0.32) * smoothstep(0.05, 0.6, vUrban) * uNight * (0.25 + 1.4 * sp) * (1.0 + uCamDist / 900.0);
          }`)},this.mesh=new St(n,this.material),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}updateHeights(e){let t=this.G,n=e.terrain,s=n.elevationExaggeration;this._regions(e);let r=n.grooveKm||0,o=n.grooveDepth||0,l=this.regionKm,a=this._stateKm(),c=n.coastCliff?3.2:1.6;for(let h=0;h<this.N;h++){let u=t.mask[h]/255,d=t.elev[h],f=(u-.5)*2,p;if(f>=0){let y=Math.min(1,f*c),g=Math.max(d,0)/1e3*s;if(p=y*(n.landLift+g),this.lakeType[h]&&(p=Math.min(p,n.landLift*.6+g*.9)),r>0&&o>0){let m=1-Vt(0,r*.7,Math.abs(l[h])),v=1-Vt(0,r*.9,a[h]);p-=o*Math.max(m,v*1.3)*y,p=Math.max(p,.04)}}else{let y=Math.min(1,-f*c),g=Math.min(-.5,Math.min(d,0)/1e3*s*.05*n.seabedScale);p=y*g}this.Y[h]=p,this.pos[h*3+1]=p,this.aGroove[h]=Math.max(-1e4,Math.min(l[h],1e4)),this.aStateD[h]=Math.min(a[h],1e4)}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aGroove.needsUpdate=!0,this.geometry.attributes.aStateD.needsUpdate=!0,this.uniforms.uGW.value=r,this.uniforms.uGDark.value=r>0?n.grooveDark:0,this.uniforms.uEarth.value.set(e.palette.earth||"#4a3a28"),this.geometry.computeVertexNormals(),this.geometry.computeBoundingSphere(),this.material.flatShading=!!n.flatShading,this.material.roughness=n.roughness,this.material.needsUpdate=!0}updateBiomes(e){let t=this.G,n=e.biomes,s=this.weights,r=Math.max(.005,n.softness),o=(a,c)=>Vt(a-r,a+r,c),l=this._urbanField();for(let a=0;a<this.N;a++){let c=a*Hl;for(let I=0;I<Hl;I++)s[c+I]=0;if(t.mask[a]<40)continue;let h=this.lat[a],u=t.elev[a],d=Math.sqrt(t.rain[a]/255)+this.noise[a]*n.zoneNoise,f=Vt(n.tropicLatitude-2.5,n.tropicLatitude+2.5,h+this.noise[a]*1.5),p=1-o(n.desertMaxRain,d),y=o(n.desertMaxRain,d)*(1-o(n.scrubMaxRain,d)),g=o(n.scrubMaxRain,d)*(1-o(n.bushMinRain,d)),m=o(n.bushMinRain,d),v=Vt(700,1e3,u);s[c+et.desert]=p,s[c+et.scrub]=y,s[c+et.farm]=g*(1-f)*(1-v),s[c+et.bush]=m*(1-f)+g*(1-f)*v,s[c+et.tropical]=(g+m)*f;let b=n.alpineStartM-(h<-40?250:0),_=Vt(b-150,b+150,u+this.noise2[a]*120),T=(1-Vt(n.coastWidthKm*.5,n.coastWidthKm,t.coastKm[a]*2+this.noise2[a]*4))*(1-Vt(30,120,u)),A=l[a],P=(1-_)*(1-T)*(1-A);for(let I=0;I<5;I++)s[c+I]*=P;s[c+et.alpine]=_*(1-A),s[c+et.coast]=T*(1-_)*(1-A),s[c+et.urban]=A}}_urbanField(){let e=this.G,t=new Float32Array(this.N);for(let n of e.places||[]){let s=G_[n.tier]||3,r=Math.round((n.lon-e.lon0)/e.step),o=Math.round((e.lat0-n.lat)/e.step),l=Math.ceil(s/5.5)+1,[a,c]=ht(n.lon,n.lat);for(let h=o-l;h<=o+l;h++)for(let u=r-l;u<=r+l;u++){if(u<0||h<0||u>=e.nx||h>=e.ny)continue;let d=h*e.nx+u,f=Math.hypot(this.X[d]-a,this.Z[d]-c)+this.noise2[d]*s*.3;t[d]=Math.max(t[d],(1-Vt(s*.35,s,f))*.85)}}return t}updateColours(e,t){let n=this.G,s=e.palette,r=e.terrain,o=e.biomes,l=this.weights,a=R=>new xe(R),c={desert:a(s.desert),scrub:a(s.scrub),farm:a(s.farmland),farmWet:a(s.farmlandWet),farmAlt:a(s.farmlandAlt),bush:a(s.bush),trop:a(s.tropical),tropDry:a(s.tropicalDry),alpine:a(s.alpine),snow:a(s.snow),coast:a(s.coast),urban:a(s.urban),salt:a(s.saltLake),fresh:a(s.freshLake)},h=R=>.5+.5*Math.cos(2*Math.PI*(t-R)/12),u=Vt(.45,.95,h(7.5)),d=h(8.5),f=h(2),p=c.farm.clone().lerp(c.farmWet,d),y=c.farmAlt.clone().lerp(c.farmWet.clone().multiplyScalar(.85),d*.8),g=c.tropDry.clone().lerp(c.trop,.35+.65*f),m=n.states.map(R=>a(s.stateColours[R.code]||"#ffffff")),v=o.patchSizeKm,b=o.patchwork,_=new xe,T=this.col,A=a(s.oceanDeep),P=a(s.oceanShallow),I=o.landSat??1,S=o.landDim??1,x=(r.grooveKm>0?r.grooveDark:0)||0,E=a(s.earth||"#4a3a28");this.regionKm||this._regions(e);for(let R=0;R<this.N;R++){let L=R*Hl,U=0,B=0,G=0;if(n.mask[R]<40){_.copy(P).lerp(A,Math.min(1,-n.elev[R]/400)),T[R*3]=_.r*.8,T[R*3+1]=_.g*.8,T[R*3+2]=_.b*.8;continue}_.copy(p).lerp(y,.5+.5*this.noise2[R]*b);let V=l[L+et.farm];U+=l[L]*c.desert.r+l[L+1]*c.scrub.r+V*_.r+l[L+3]*c.bush.r+l[L+4]*g.r,B+=l[L]*c.desert.g+l[L+1]*c.scrub.g+V*_.g+l[L+3]*c.bush.g+l[L+4]*g.g,G+=l[L]*c.desert.b+l[L+1]*c.scrub.b+V*_.b+l[L+3]*c.bush.b+l[L+4]*g.b;let H=l[L+et.alpine];if(H>0){let ye=u*Vt(o.alpineStartM+50-(this.lat[R]<-40?250:0),o.alpineStartM+550,n.elev[R]+this.noise2[R]*150);_.copy(c.alpine).lerp(c.snow,ye),U+=H*_.r,B+=H*_.g,G+=H*_.b}let te=l[L+et.coast],oe=l[L+et.urban];U+=te*c.coast.r+oe*c.urban.r,B+=te*c.coast.g+oe*c.urban.g,G+=te*c.coast.b+oe*c.urban.b;let fe=l[L]+l[L+1]+V+l[L+3]+l[L+4]+H+te+oe||1;this.aFarm[R]=this.lakeType[R]?0:V/fe,this.aDesert[R]=this.lakeType[R]?0:(l[L]+l[L+1]*.5)/fe,this.aUrban[R]=oe/fe,U/=fe,B/=fe,G/=fe,this.lakeType[R]===1?(U=c.salt.r,B=c.salt.g,G=c.salt.b):this.lakeType[R]===2&&(U=c.fresh.r,B=c.fresh.g,G=c.fresh.b);let Ie=m[n.state[R]-1];if(Ie){let ye=r.borderTint*(1-Vt(0,r.borderBandKm,this.borderKm[R])),de=Math.min(1,r.stateWash+ye);U+=(Ie.r-U)*de,B+=(Ie.g-B)*de,G+=(Ie.b-G)*de}if(I!==1||S!==1){let ye=.3*U+.59*B+.11*G;U=(ye+(U-ye)*I)*S,B=(ye+(B-ye)*I)*S,G=(ye+(G-ye)*I)*S}if(x>0){let ye=r.coastCliff?1-Vt(.55,.85,n.mask[R]/255):0,de=Math.min(1,ye*x);U+=(E.r-U)*de,B+=(E.g-B)*de,G+=(E.b-G)*de}let ze=1+this.noise2[R]*o.colourVariation+(Fi(R,7)-.5)*o.colourVariation*.6;T[R*3]=U*ze,T[R*3+1]=B*ze,T[R*3+2]=G*ze}this.geometry.attributes.color.needsUpdate=!0,this.geometry.attributes.aFarm.needsUpdate=!0,this.geometry.attributes.aDesert.needsUpdate=!0,this.geometry.attributes.aUrban.needsUpdate=!0,this.uniforms.uPatch.value=b,this.uniforms.uPatchKm.value=v,this.uniforms.uDune.value=o.duneStreaks??.5,this.uniforms.uGrain.value=o.grain??0}_cell(e,t){let n=(e-this.x0)/this.dx,s=(t-this.z0)/this.dz;return[n,s]}heightAt(e,t){let{nx:n,ny:s}=this.G,[r,o]=this._cell(e,t),l=Math.floor(r),a=Math.floor(o);if(l<0||a<0||l>=n-1||a>=s-1)return-1;let c=r-l,h=o-a,u=a*n+l,d=this.Y;return(d[u]*(1-c)+d[u+1]*c)*(1-h)+(d[u+n]*(1-c)+d[u+n+1]*c)*h}indexAt(e,t){let{nx:n,ny:s}=this.G,[r,o]=this._cell(e,t),l=Math.round(r),a=Math.round(o);return l<0||a<0||l>=n||a>=s?-1:a*n+l}slopeAt(e,t){return Math.hypot(this.heightAt(e+3,t)-this.heightAt(e-3,t),this.heightAt(e,t+3)-this.heightAt(e,t-3))/(2*3)}};var ba={kurrajong:{colour:"#f2b632",icon:"\u{1F33E}",short:"Kurrajong Downs",blurb:"Farm management. Two-year story, four endings. Relocated to the Darling Downs, QLD."},mountainside:{colour:"#7cc8ff",icon:"\u{1F3D4}",short:"Mountainside",blurb:"Property developer in Jindabyne NSW. Five acts, 16 chapters."},restaurants:{colour:"#ff6f59",icon:"\u{1F37D}",short:"Coastal Restaurants",blurb:"New: fine dining, high-volume mid-tier and a bar on Victoria's Surf Coast."},mine:{colour:"#ff9f1c",icon:"\u26CF",short:"Pilbara Mine",blurb:"New: iron ore in the Hamersley Range, WA. China demand, AUD, cyclone season."},vineyard:{colour:"#b04a8c",icon:"\u{1F347}",short:"Barossa Vineyard",blurb:"New: wine oversupply, falling demand and the legacy of China tariffs, SA."}},Wl=class{constructor(e,t,n){this.group=new Ut,e.add(this.group),this.items=[];let s=new Ct(1,1,.35,6).rotateX(Math.PI/2),r=new Ct(.06,.06,1,6).translate(0,.5,0),o=new oa(.8,1,40).rotateX(-Math.PI/2);for(let l of n){let a=ba[l.id]||{colour:"#ffffff",short:l.name},[c,h]=ht(l.lon,l.lat),u=Math.max(0,t.heightAt(c,h)),d=new Ut;d.position.set(c,u,h);let f=new xe(a.colour),p=new St(s,new Lt({color:f,emissive:f,emissiveIntensity:.35,roughness:.4,metalness:.2})),y=new St(new Ct(1.12,1.12,.25,6).rotateX(Math.PI/2),new Lt({color:"#fff6e0",roughness:.5})),g=new St(r,new Lt({color:"#fff6e0"})),m=new St(o,new Bn({color:f,transparent:!0,opacity:.8,depthWrite:!1}));m.renderOrder=3;let v=new Ut;v.add(y,p),d.add(g,v,m),p.userData.site=l,y.userData.site=l,this.group.add(d),this.items.push({site:l,style:a,group:d,head:v,pole:g,ring:m,token:p,rim:y,base:new O(c,u,h)})}this.pickables=this.items.flatMap(l=>[l.token,l.rim]),this.selected=null}update(e,t,n,s){let r=e.markers,o=r.scale*Je.clamp(n/55,2,60);for(let l of this.items){let a=this.selected===l.site.id,c=o*(a?1.25:1);l.pole.scale.set(c,c*3.2,c),l.head.position.y=c*3.2+c*.9,l.head.scale.setScalar(c),l.head.lookAt(t.position.x,l.base.y+l.head.position.y,t.position.z),l.head.position.y+=Math.sin(s*2+l.base.x)*c*.15*r.pulse;let h=(s*.6*Math.max(.2,r.pulse)+l.base.x*.01)%1;l.ring.scale.setScalar(c*(1+h*2.2)),l.ring.material.opacity=(1-h)*.85*(r.pulse>0?1:.5),l.ring.position.y=.4}}},Xl=class{constructor(e,t,n){this.root=e,this.list=[];let s=t,r={NSW:[.6,.6],QLD:[1.2,1.5],WA:[.8,0],TAS:[0,.1],VIC:[.3,.15],NT:[0,0],SA:[-.3,.6],ACT:[0,0]},o=n.states.map(()=>[0,0,0]);for(let l=0;l<s.N;l++)if(n.mask[l]>200){let a=o[n.state[l]-1];a[0]+=s.lon[l],a[1]+=s.lat[l],a[2]++}n.states.forEach((l,a)=>{if(l.code==="ACT")return;let c=o[a];if(!c[2])return;let[h,u]=r[l.code]||[0,0];this._add("state",l.name.toUpperCase(),c[0]/c[2]+h,c[1]/c[2]+u,s)});for(let l of["abs","sa3"]){let a=ou(l);if(!a||l==="sa3"&&a===window.OZ_REGIONS)continue;let c=lu(a),h=a.names.length,u=Array.from({length:h+1},()=>[0,0,0]);for(let d=0;d<c.length;d++){let f=c[d];f&&n.mask[d]>200&&(u[f][0]+=s.lon[d],u[f][1]+=s.lat[d],u[f][2]++)}a.names.forEach((d,f)=>{let p=u[f+1];if(!p[2]||d.name.startsWith("Greater")||d.name==="Australian Capital Territory")return;let y=d.name.replace(/^(Western Australia|South Australia|Northern Territory|Queensland) - /,"").replace(" exc Newcastle",""),g=this._add("region",y,p[0]/p[2],p[1]/p[2]-(l==="sa3"?.1:.35),s);g.src=l,g.cells=p[2]})}for(let l of n.places||[]){let a=l.tier==="metropolis"?"metro":l.tier==="capital"?"capital":l.tier==="city"?"city":"town";this._add(a,l.name,l.lon,l.lat,s)}}_add(e,t,n,s,r){let o=document.createElement("div");o.className="lbl lbl-"+e,o.textContent=t,this.root.appendChild(o);let[l,a]=ht(n,s),c={kind:e,el:o,pos:new O(l,Math.max(0,r.heightAt(l,a))+.5,a)};return this.list.push(c),c}addSite(e,t){let n=document.createElement("div");n.className="lbl lbl-site",n.innerHTML=`<span class="dot" style="background:${e.style.colour}"></span>${e.style.icon||""} ${e.style.short}`,n.addEventListener("click",r=>{r.stopPropagation(),t(e.site)}),this.root.appendChild(n);let s={kind:"site",el:n,pos:e.base,item:e};this.list.push(s)}update(e,t,n,s,r){let o=e.labels,l=new O;for(let a of this.list){let c=1;if(a.kind==="state")c=o.states?Je.smoothstep(n,o.stateFadeKm*.6,o.stateFadeKm):0;else if(a.kind==="metro")c=o.cities?1-Je.smoothstep(n,o.cityFadeKm*2.2,o.cityFadeKm*3):0;else if(a.kind==="capital")c=o.cities?1-Je.smoothstep(n,o.cityFadeKm,o.cityFadeKm*1.4):0;else if(a.kind==="city")c=o.cities?1-Je.smoothstep(n,o.cityFadeKm*.45,o.cityFadeKm*.6):0;else if(a.kind==="town")c=o.cities?1-Je.smoothstep(n,o.cityFadeKm*.18,o.cityFadeKm*.25):0;else if(a.kind==="site")c=e.markers.showLabels?1:0;else if(a.kind==="region"){let h=a.src==="sa3"?Je.clamp(Math.sqrt(a.cells)*90,500,3e3):3e3;c=e.terrain.regions&&e.terrain.regionSource===a.src&&o.regions!==!1?Je.smoothstep(n,120,250)*(1-Je.smoothstep(n,h*.8,h)):0}if(a.kind==="site"?l.copy(a.item.base).setY(a.item.base.y+a.item.head.position.y+a.item.head.scale.y*1.6):l.copy(a.pos),l.project(t),c<.02||l.z>1||l.x<-1.1||l.x>1.1||l.y<-1.1||l.y>1.1){a.el.style.display="none";continue}a.el.style.display="block",a.el.style.opacity=c.toFixed(2),a.el.style.transform=`translate(-50%, -100%) translate(${(l.x+1)/2*s}px, ${(1-l.y)/2*r}px)`}}};var dr={kurrajong:{lon:151.26,lat:-27.18,colour:"#e0b040",icon:"\u{1F33E}",short:"Kurrajong Downs",what:"Cattle and cropping on the Darling Downs",milestone:3},mountainside:{lon:148.6236,lat:-36.4167,colour:"#8fc3e0",icon:"\u{1F3D4}",short:"Mountainside",what:"Property development in the Snowy Mountains",milestone:4},restaurants:{lon:143.975,lat:-38.542,colour:"#e0765a",icon:"\u{1F37D}",short:"Kevin and Fred's",what:"Three restaurants on the Great Ocean Road",milestone:6},mine:{lon:117.79,lat:-22.69,colour:"#e09a3a",icon:"\u26CF",short:"Pilbara Mine",what:"Iron ore in the Hamersley Range",milestone:7},vineyard:{lon:140.75,lat:-34.17,colour:"#b04a8c",icon:"\u{1F347}",short:"Riverland Vineyard",what:"Wine grapes on the Murray",milestone:8}};if(typeof window<"u"){window.OZ_HUB=!0,window.OZ_DATA&&(window.OZ_DATA.sites=Object.values(qt).map(e=>({id:e.id,name:e.title,state:e.state,anchor_town:e.town,region:e.area,status:"fixed",lon:dr[e.id].lon,lat:dr[e.id].lat})));for(let e of Object.keys(dr)){let t=dr[e];ba[e]={colour:t.colour,icon:t.icon,short:t.short,blurb:t.what}}let i=window.OZ_SETTINGS;i&&(i.startPreset=i.presets.D?"D":i.startPreset,i.defaults.lighting.autoTime=!1)}var Ui=class i{constructor(e,t,n,s,r="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("name"),i.nextNameID=i.nextNameID||0,this.$name.id=`lil-gui-name-${++i.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},cu=class extends Ui{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function hu(i){let e,t;return(e=i.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}var H_={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:hu,toHexString:hu},wa={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},V_={isPrimitive:!1,match:i=>Array.isArray(i),fromHexString(i,e,t=1){let n=wa.fromHexString(i);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(n&255)/255*t},toHexString([i,e,t],n=1){n=255/n;let s=i*n<<16^e*n<<8^t*n<<0;return wa.toHexString(s)}},W_={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,e,t=1){let n=wa.fromHexString(i);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(n&255)/255*t},toHexString({r:i,g:e,b:t},n=1){n=255/n;let s=i*n<<16^e*n<<8^t*n<<0;return wa.toHexString(s)}},X_=[H_,wa,V_,W_];function Y_(i){return X_.find(e=>e.match(i))}var uu=class extends Ui{constructor(e,t,n,s){super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Y_(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{let r=hu(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},Ma=class extends Ui{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}},du=class extends Ui{constructor(e,t,n,s,r,o){super(e,t,n,"number"),this._initInput(),this.min(s),this.max(r);let l=o!==void 0;this.step(l?o:this._getImplicitStep(),l),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;let t=()=>{let v=parseFloat(this.$input.value);isNaN(v)||(this._stepExplicit&&(v=this._snap(v)),this.setValue(this._clamp(v)))},n=v=>{let b=parseFloat(this.$input.value);isNaN(b)||(this._snapClampSetValue(b+v),this.$input.value=this.getValue())},s=v=>{v.key==="Enter"&&this.$input.blur(),v.code==="ArrowUp"&&(v.preventDefault(),n(this._step*this._arrowKeyMultiplier(v))),v.code==="ArrowDown"&&(v.preventDefault(),n(this._step*this._arrowKeyMultiplier(v)*-1))},r=v=>{this._inputFocused&&(v.preventDefault(),n(this._step*this._normalizeMouseWheel(v)))},o=!1,l,a,c,h,u,d=5,f=v=>{l=v.clientX,a=c=v.clientY,o=!0,h=this.getValue(),u=0,window.addEventListener("mousemove",p),window.addEventListener("mouseup",y)},p=v=>{if(o){let b=v.clientX-l,_=v.clientY-a;Math.abs(_)>d?(v.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(b)>d&&y()}if(!o){let b=v.clientY-c;u-=b*this._step*this._arrowKeyMultiplier(v),h+u>this._max?u=this._max-h:h+u<this._min&&(u=this._min-h),this._snapClampSetValue(h+u)}c=v.clientY},y=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",y)},g=()=>{this._inputFocused=!0},m=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",f),this.$input.addEventListener("focus",g),this.$input.addEventListener("blur",m)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");let e=(m,v,b,_,T)=>(m-v)/(b-v)*(T-_)+_,t=m=>{let v=this.$slider.getBoundingClientRect(),b=e(m,v.left,v.right,this._min,this._max);this._snapClampSetValue(b)},n=m=>{this._setDraggingStyle(!0),t(m.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=m=>{t(m.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)},o=!1,l,a,c=m=>{m.preventDefault(),this._setDraggingStyle(!0),t(m.touches[0].clientX),o=!1},h=m=>{m.touches.length>1||(this._hasScrollBar?(l=m.touches[0].clientX,a=m.touches[0].clientY,o=!0):c(m),window.addEventListener("touchmove",u,{passive:!1}),window.addEventListener("touchend",d))},u=m=>{if(o){let v=m.touches[0].clientX-l,b=m.touches[0].clientY-a;Math.abs(v)>Math.abs(b)?c(m):(window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d))}else m.preventDefault(),t(m.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d)},f=this._callOnFinishChange.bind(this),p=400,y,g=m=>{if(Math.abs(m.deltaX)<Math.abs(m.deltaY)&&this._hasScrollBar)return;m.preventDefault();let b=this._normalizeMouseWheel(m)*this._step;this._snapClampSetValue(this.getValue()+b),this.$input.value=this.getValue(),clearTimeout(y),y=setTimeout(f,p)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",h,{passive:!1}),this.$slider.addEventListener("wheel",g,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},fu=class extends Ui{constructor(e,t,n,s){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{let n=document.createElement("option");n.textContent=t,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},pu=class extends Ui{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},$_=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.root > .title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.root > .children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.root > .children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.root > .children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.allow-touch-styles, .lil-gui.allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.force-touch-styles, .lil-gui.force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-gui .controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-gui .controller.disabled {
  opacity: 0.5;
}
.lil-gui .controller.disabled, .lil-gui .controller.disabled * {
  pointer-events: none !important;
}
.lil-gui .controller > .name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-gui .controller .widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-gui .controller.string input {
  color: var(--string-color);
}
.lil-gui .controller.boolean {
  cursor: pointer;
}
.lil-gui .controller.color .display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-gui .controller.color .display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-gui .controller.color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-gui .controller.color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-gui .controller.option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-gui .controller.option .display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-gui .controller.option .display.focus {
    background: var(--focus-color);
  }
}
.lil-gui .controller.option .display.active {
  background: var(--focus-color);
}
.lil-gui .controller.option .display:after {
  font-family: "lil-gui";
  content: "\u2195";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-gui .controller.option .widget,
.lil-gui .controller.option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-gui .controller.option .widget:hover .display {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number input {
  color: var(--number-color);
}
.lil-gui .controller.number.hasSlider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-gui .controller.number .slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-gui .controller.number .slider:hover {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number .slider.active {
  background: var(--focus-color);
}
.lil-gui .controller.number .slider.active .fill {
  opacity: 0.95;
}
.lil-gui .controller.number .fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-gui-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-gui-dragging * {
  cursor: ew-resize !important;
}

.lil-gui-dragging.lil-gui-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .title:before {
  font-family: "lil-gui";
  content: "\u25BE";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-gui-dragging) .lil-gui .title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.root > .title:focus {
  text-decoration: none !important;
}
.lil-gui.closed > .title:before {
  content: "\u25B8";
}
.lil-gui.closed > .children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.closed:not(.transition) > .children {
  display: none;
}
.lil-gui.transition > .children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.root > .children > .lil-gui > .title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.root > .children > .lil-gui.closed > .title {
  border-bottom-color: transparent;
}
.lil-gui + .controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "\u2713";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff");
}`;function q_(i){let e=document.createElement("style");e.innerHTML=i;let t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}var fp=!1,Yl=class i{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:s,title:r="Controls",closeFolders:o=!1,injectStyles:l=!0,touchStyles:a=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),a&&this.domElement.classList.add("allow-touch-styles"),!fp&&l&&(q_($_),fp=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=o}add(e,t,n,s,r){if(Object(n)===n)return new fu(this,e,t,n);let o=e[t];switch(typeof o){case"number":return new du(this,e,t,n,s,r);case"boolean":return new cu(this,e,t);case"string":return new pu(this,e,t);case"function":return new Ma(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,o)}addColor(e,t,n=1){return new uu(this,e,t,n)}addFolder(e){let t=new i({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof Ma||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof Ma)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");let n=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);let s=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}};var $l=class{constructor(e,t){let n=t.G,s=t.N,r=new Uint8Array(s*4);for(let c=0;c<s;c++){let h=n.mask[c]>=128,u=h?0:Math.max(1,-n.elev[c]);r[c*4]=Math.round(Math.sqrt(Math.min(u,6e3)/6e3)*255),r[c*4+1]=h?0:n.seaKm[c],r[c*4+2]=n.mask[c],r[c*4+3]=255}for(let c=0;c<3;c++){let h=r.slice();for(let u=1;u<n.ny-1;u++)for(let d=1;d<n.nx-1;d++){let f=u*n.nx+d;if(n.mask[f]>=128)continue;let p=0,y=0;for(let g=-1;g<=1;g++)for(let m=-1;m<=1;m++){let v=f+g*n.nx+m;n.mask[v]>=128||(p+=h[v*4],y++)}r[f*4]=Math.round(p/y)}}let o=new Ks(r,n.nx,n.ny,fn);o.magFilter=cn,o.minFilter=cn,o.wrapS=o.wrapT=Yn,o.needsUpdate=!0;let l=t.bounds;this.uniforms={uDepth:{value:o},uMin:{value:new be(l.x0,l.z0)},uSize:{value:new be(l.x1-l.x0,l.z1-l.z0)},uTime:{value:0},uSunDir:{value:new O(0,1,0)},uSunCol:{value:new xe(1,1,1)},uAmb:{value:new xe(.4,.45,.5)},uShallow:{value:new xe},uMid:{value:new xe},uDeep:{value:new xe},uReefCol:{value:new xe},uFoamCol:{value:new xe},uFalloff:{value:1800},uCaustic:{value:0},uGlitter:{value:0},uFoamW:{value:10},uWave:{value:.5},uSpeed:{value:1},uShine:{value:.7},uReef:{value:.8},uCam:{value:new O},uFogCol:{value:new xe},uFogNear:{value:1e5},uFogFar:{value:2e5}},this.material=new rn({uniforms:this.uniforms,vertexShader:`
        varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        uniform sampler2D uDepth; uniform vec2 uMin, uSize; uniform float uTime;
        uniform vec3 uSunDir, uSunCol, uAmb, uShallow, uMid, uDeep, uReefCol, uFoamCol, uCam, uFogCol;
        uniform float uFalloff, uCaustic, uGlitter, uFoamW, uWave, uSpeed, uShine, uReef, uFogNear, uFogFar;
        varying vec3 vW;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
          return mix(mix(h(i),h(i+vec2(1,0)),u.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x), u.y); }
        void main(){
          vec2 uv = (vW.xz - uMin) / uSize;
          bool inside = all(greaterThan(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)));
          vec4 t = inside ? texture2D(uDepth, uv) : vec4(1.0, 1.0, 0.0, 1.0);
          float depthM = t.r * t.r * 6000.0;
          float seaKm = t.g * 510.0;
          if (!inside) seaKm = 600.0;
          float d01 = clamp(depthM / uFalloff, 0.0, 1.0);
          vec3 col = mix(uShallow, uMid, smoothstep(0.0, 0.12, d01));
          col = mix(col, uDeep, smoothstep(0.12, 1.0, d01));
          // Great Barrier Reef: stylised patches on the shallow shelf off Queensland
          float lon = vW.x / ${ru.toFixed(4)} + ${133.35.toFixed(4)};
          float lat = ${(-26.65).toFixed(4)} - vW.z / ${au.toFixed(4)};
          float zone = smoothstep(142.0, 143.5, lon) * smoothstep(-25.0, -23.5, lat) * (1.0 - smoothstep(-11.5, -10.0, lat));
          zone *= smoothstep(10.0, 30.0, seaKm) * (1.0 - smoothstep(90.0, 200.0, seaKm)) * (1.0 - smoothstep(60.0, 150.0, depthM));
          float rp = n2(vW.xz * 0.06) * 0.65 + n2(vW.xz * 0.21) * 0.35;
          col = mix(col, uReefCol, zone * smoothstep(0.52, 0.62, rp) * uReef);
          // stylised waves: a few directional sine swells with noise-warped phase (smooth analytic normals)
          float tt = uTime * uSpeed;
          float fdw = length(vW - uCam);
          float wa = uWave * (1.0 - smoothstep(120.0, 520.0, fdw));
          vec2 grad = vec2(0.0);
          vec2 dirs[4]; dirs[0] = vec2(0.8, 0.6); dirs[1] = vec2(-0.6, 0.8); dirs[2] = vec2(0.96, -0.28); dirs[3] = vec2(0.2, 0.98);
          float fr[4]; fr[0] = 0.9; fr[1] = 1.45; fr[2] = 2.3; fr[3] = 3.4;
          float warp = n2(vW.xz * 0.02) * 6.0;
          for (int i = 0; i < 4; i++) {
            float ph = dot(dirs[i], vW.xz) * fr[i] + tt * (0.9 + float(i) * 0.35) + warp;
            grad += dirs[i] * cos(ph) * (0.13 / (1.0 + float(i) * 0.8));
          }
          vec3 N = normalize(vec3(-grad.x * wa, 1.0, -grad.y * wa));
          vec3 V = normalize(uCam - vW);
          vec3 L = normalize(uSunDir);
          float diff = max(dot(N, L), 0.0);
          col *= uAmb + uSunCol * (0.35 + 0.45 * diff);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 120.0) * uShine * (1.0 - smoothstep(800.0, 4000.0, fdw) * 0.9);
          col += uSunCol * spec * 0.3 * step(0.0, L.y);
          // stylised crest lines in shallow water
          float crest = smoothstep(0.92, 1.0, sin(dot(vW.xz, dirs[0]) * 1.1 + tt * 1.3 + warp * 2.0)) * (1.0 - smoothstep(20.0, 120.0, depthM));
          col += vec3(0.08) * crest * wa;
          // sunlight through the shallows: a soft shifting web of caustics (Vassalia look)
          if (uCaustic > 0.0) {
            vec2 cp = vW.xz * 0.9;
            float ca = sin(cp.x * 1.3 + sin(cp.y * 1.1 + tt * 0.9) * 1.4 + tt * 0.6), cb = sin(cp.y * 1.45 + sin(cp.x * 0.95 - tt * 0.7) * 1.3 - tt * 0.5);
            float cs = pow(1.0 - abs(ca * cb), 5.0) * (1.0 - smoothstep(10.0, 90.0, depthM)) * (1.0 - smoothstep(150.0, 500.0, fdw));
            col += mix(uShallow, vec3(1.0), 0.5) * cs * 0.18 * uCaustic;
          }
          // glitter twinkling on the ripples
          if (uGlitter > 0.0) {
            vec2 gq = vW.xz * 0.9 + vec2(tt * 0.05, 0.0), gc = floor(gq); float gh = h(gc), tw = max(0.0, sin(tt * 2.6 + gh * 63.0));
            float gl = step(0.9, gh) * pow(tw, 10.0) * (1.0 - smoothstep(0.12, 0.3, length(fract(gq) - 0.5))) * (1.0 - smoothstep(150.0, 450.0, fdw)) * step(0.0, L.y);
            col += vec3(1.0, 0.95, 0.85) * gl * 0.5 * uGlitter;
          }
          float fres = pow(1.0 - max(dot(V, vec3(0,1,0)), 0.0), 4.0);
          col = mix(col, col * 1.2 + vec3(0.02, 0.04, 0.06), fres * 0.4);
          // foam: crisp line where the land mask meets the sea, plus a soft surf band
          float mask = t.b;
          float nz = n2(vW.xz * 0.5 + tt * 0.2);
          float shore = smoothstep(0.18 - uFoamW * 0.008, 0.42, mask + (nz - 0.5) * 0.12);
          float surf = (1.0 - smoothstep(0.0, uFoamW, seaKm)) * smoothstep(0.55, 0.9, n2(vW.xz * 0.25 - tt * 0.15)) * 0.35;
          float foam = clamp(max(shore, surf), 0.0, 1.0);
          col = mix(col, uFoamCol * (uAmb + uSunCol * 0.6), foam * 0.85);
          float fd = length(vW - uCam);
          col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, fd));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});let a=new rs(4e4,34e3,1,1).rotateX(-Math.PI/2);this.mesh=new St(a,this.material),this.mesh.receiveShadow=!1,e.add(this.mesh)}apply(e){let t=this.uniforms,n=e.palette,s=e.ocean;t.uShallow.value.set(n.oceanShallow),t.uMid.value.set(n.oceanMid),t.uDeep.value.set(n.oceanDeep),t.uReefCol.value.set(n.reef),t.uFoamCol.value.set(n.foam),t.uFalloff.value=s.depthFalloffM,t.uFoamW.value=s.foamWidthKm,t.uWave.value=s.waveStrength,t.uSpeed.value=s.waveSpeed,t.uCaustic.value=s.caustics||0,t.uGlitter.value=s.glitter||0,t.uShine.value=s.shine,t.uReef.value=s.reefs}};function wn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Tt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}a.setIndex(u)}for(let h in r){let u=pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let p=pp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(p)}}return a}function pp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),l=new it(o,t,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let y=h.getComponent(d,p);l.setComponent(d+u,p,y)}}else o.set(h.array,a);a+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var gs={value:new O},Bi={value:0};function Oi(i,e,{tint:t=!1,windows:n=null}={}){return i.onBeforeCompile=s=>{s.uniforms.uCamPos=gs,s.uniforms.uFade=e;let r=s.vertexShader;if(r=r.replace("#include <common>",`#include <common>
      uniform vec3 uCamPos; uniform vec2 uFade;
      ${t?"attribute float aTint;":""}
      ${n?"varying vec3 vWPos; varying vec3 vWNrm;":""}`),r=r.replace("#include <begin_vertex>",`
      vec4 _io = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      float _d = distance(_io.xyz, uCamPos);
      float _f = 1.0 - smoothstep(uFade.x, uFade.y, _d);
      vec3 transformed = position * _f;`),t&&(r=r.replace("#include <color_vertex>",`
        vColor = vec3(1.0);
        #ifdef USE_COLOR
          vColor *= color;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vColor *= mix(vec3(1.0), instanceColor.xyz, aTint);
        #endif`)),n){r=r.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 _wp = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
        vWPos = _wp.xyz;
        vWNrm = normalize(mat3(modelMatrix * instanceMatrix) * normal);`),s.uniforms.uNight=Bi,s.uniforms.uGlow=n.glow;let o=s.fragmentShader;o=o.replace("#include <common>",`#include <common>
        uniform float uNight; uniform float uGlow; varying vec3 vWPos; varying vec3 vWNrm;
        float _h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`),o=o.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          float side = 1.0 - smoothstep(0.3, 0.6, abs(vWNrm.y));
          vec2 g = vec2((vWPos.x + vWPos.z) / 0.22, vWPos.y / 0.3);
          vec2 f = fract(g);
          float win = step(0.25, f.x) * step(0.35, f.y) * step(0.45, _h(floor(g)));
          totalEmissiveRadiance += vec3(1.0, 0.66, 0.3) * win * side * uNight * uGlow * 1.3;
        }`),s.fragmentShader=o}s.vertexShader=r},i}function zi(i){let e=new Ii({depthPacking:ar});return e.onBeforeCompile=t=>{t.uniforms.uCamPos=gs,t.uniforms.uFade=i,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uCamPos; uniform vec2 uFade;`).replace("#include <begin_vertex>",`
        vec4 _io = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float _f = 1.0 - smoothstep(uFade.x, uFade.y, distance(_io.xyz, uCamPos));
        vec3 transformed = position * _f;`)},e}function ys(i,e,t,n,s,r,o=600){let l=new Map;for(let y of s){let g=Math.floor(y.x/o)+","+Math.floor(y.z/o);l.has(g)||l.set(g,[]),l.get(g).push(y)}let a=new _t,c=new hn,h=new O,u=new O,d=new O(0,1,0),f=new xe,p=[];for(let[,y]of l){let g=new pi(e,t,y.length),m=0,v=0;y.forEach((b,_)=>{c.setFromAxisAngle(d,b.rot||0),h.set(b.sx,b.sy,b.sz),u.set(b.x,b.y,b.z),a.compose(u,c,h),g.setMatrixAt(_,a),f.copy(b.color),g.setColorAt(_,f),m+=b.x,v+=b.z}),g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.castShadow=!0,g.receiveShadow=!0,g.customDepthMaterial=n,g.userData.center=new O(m/y.length,0,v/y.length),g.userData.radius=g.boundingSphere.radius,i.add(g),p.push(g)}return{meshes:p,update(y){for(let g of p){let m=g.userData.center.distanceTo(y)-g.userData.radius;g.visible=m<r.value.y}},dispose(){for(let y of p)i.remove(y),y.dispose()}}}function Hn(i,e,t){i=i.index?i.toNonIndexed():i;let n=i.attributes.position.count,s=new xe(e),r=new Float32Array(n*3),o=new Float32Array(n);for(let l=0;l<n;l++)r[l*3]=s.r,r[l*3+1]=s.g,r[l*3+2]=s.b,o[l]=t;return i.setAttribute("color",new it(r,3)),i.setAttribute("aTint",new it(o,1)),i.deleteAttribute("uv"),i}function J_(){let i=new Ct(.05,.09,.62,5,1,!0).translate(0,.31,0),e=new Ct(.025,.04,.35,4,1,!0).rotateZ(.6).translate(.1,.6,0),t=new dn(.34,0).scale(1.15,.7,1.05).translate(.02,.86,0),n=new dn(.24,0).scale(1.1,.75,1).translate(.24,.72,.08),s=new dn(.22,0).scale(1,.75,1.1).translate(-.2,.74,-.1);return wn([Hn(i,"#e6ddd0",0),Hn(e,"#d9cfc0",0),Hn(t,"#ffffff",1),Hn(n,"#f0f0f0",1),Hn(s,"#e8e8e8",1)])}function j_(){let i=new Ct(.05,.08,.5,5,1,!0).translate(0,.25,0),e=new dn(.42,0).scale(1,.85,1).translate(0,.78,0),t=new dn(.28,0).translate(.08,1.08,.05);return wn([Hn(i,"#8a6a4a",0),Hn(e,"#ffffff",1),Hn(t,"#f4f4f4",1)])}function Q_(){let i=new dn(.3,0).scale(1.3,.55,1.2).translate(0,.14,0),e=new dn(.2,0).scale(1.2,.6,1.2).translate(.28,.1,.12);return wn([Hn(i,"#ffffff",1),Hn(e,"#eeeeee",1)])}function eb(){return Hn(new Ci(.5,0).scale(1.2,.55,.9).translate(0,.12,0),"#ffffff",1)}function tb(){let i=new Bt(1,1,5,2).translate(0,.5,0),e=i.attributes.position,t=Gt(5);for(let c=0;c<e.count;c++){let h=e.getY(c),u=Math.hypot(e.getX(c),e.getZ(c));if(h>.01&&h<.99){let d=1+(t()-.5)*.25;e.setX(c,e.getX(c)*d*(h<.4?1.15:.9)),e.setZ(c,e.getZ(c)*d),e.setY(c,h+(t()-.5)*.08)}u<.001&&h>.9&&e.setX(c,.08)}let n=i.toNonIndexed();n.computeVertexNormals();let s=n.attributes.position.count,r=new Float32Array(s*3),o=new Float32Array(s),l=new xe("#ffffff"),a=new xe("#f4f1ea");for(let c=0;c<s;c++){let h=n.attributes.position.getY(c),u=h>.72?a:l;r[c*3]=u.r,r[c*3+1]=u.g,r[c*3+2]=u.b,o[c]=h>.72?.25:1}return n.setAttribute("color",new it(r,3)),n.setAttribute("aTint",new it(o,1)),n.deleteAttribute("uv"),n}var ql=class{constructor(e,t){this.scene=e,this.T=t,this.group=new Ut,e.add(this.group),this.treeFade={value:new be(450,900)},this.rockFade={value:new be(450,900)};let n=s=>Oi(new Lt({vertexColors:!0,roughness:.9,flatShading:!0}),s,{tint:!0});this.treeMat=n(this.treeFade),this.rockMat=n(this.rockFade),this.treeDepth=zi(this.treeFade),this.rockDepth=zi(this.rockFade),this.geos={gum:J_(),trop:j_(),shrub:Q_(),rock:eb(),peak:tb()},this.sets=[]}rebuild(e,t){for(let x of this.sets)x.dispose();this.sets=[];let n=this.T,s=n.G,r=n.weights,o=e.trees,l=e.palette;this.treeFade.value.set(o.fadeStartKm,o.fadeEndKm),this.rockFade.value.set(o.fadeStartKm*.8,o.fadeEndKm*.8);let a=Gt(1234),c={gum:[],trop:[],shrub:[],rock:[]},h=n.N,u=8,d={gum:new Float32Array(h),trop:new Float32Array(h),shrub:new Float32Array(h)},f=0,p=o.clumping;for(let x=0;x<h;x++){if(s.mask[x]<160||n.lakeType[x])continue;let E=x*u,R=p>0?Math.max(0,Math.min(1,.5+ki(n.lon[x]*2.1+9,n.lat[x]*2.1,3)*1.8*p+(1-p)*.5)):1,L=s.elev[x]>e.biomes.alpineStartM+350?.2:1,U=(r[E+et.bush]*1+r[E+et.farm]*.06+r[E+et.alpine]*.55*L+r[E+et.coast]*.08+r[E+et.scrub]*.05)*(.25+.75*R),B=r[E+et.tropical]*(.25+.75*R)*(.35+.65*s.rain[x]/255),G=r[E+et.scrub]*.45+r[E+et.desert]*.16+r[E+et.tropical]*.08;d.gum[x]=U,d.trop[x]=B,d.shrub[x]=G,f+=U+B+G}let g=o.maxCount*o.density/Math.max(1,f),m={gum:[new xe(l.bush).multiplyScalar(.75),new xe("#7f9a6a"),new xe("#5c7a4c")],trop:[new xe(l.tropical).multiplyScalar(.7),new xe("#2f7a3f"),new xe("#4f8f3a")],shrub:[new xe(l.scrub).lerp(new xe("#8a9a5a"),.6),new xe("#9aa46a"),new xe("#b5a86a")]},v=Math.abs(n.dx),b=Math.abs(n.dz),_={gum:2.6,trop:2.4,shrub:1.4};for(let x=0;x<h;x++)for(let E of["gum","trop","shrub"]){let R=d[E][x]*g;for(;R>0;){if(a()<Math.min(1,R)){let L=n.X[x]+(a()-.5)*v,U=n.Z[x]+(a()-.5)*b,B=n.heightAt(L,U);if(B>.05){let G=_[E]*o.scale*(.65+a()*.7),V=m[E],H=V[Math.floor(a()*V.length)].clone().multiplyScalar(.85+a()*.3);c[E].push({x:L,y:B-.05,z:U,sx:G,sy:G*(.85+a()*.35),sz:G,rot:a()*6.28,color:H})}}R-=1}}let T=e.rocks,A=new xe(T.colour),P=9e3*T.density;for(let x=0;x<P*4&&c.rock.length<P;x++){let E=Math.floor(a()*h);if(s.mask[E]<180||n.lakeType[E])continue;let R=E*u,L=r[R+et.desert]*.5+r[R+et.scrub]*.25+r[R+et.alpine]*.6+Math.min(1,n.slopeAt(n.X[E],n.Z[E])*4)*.6;if(a()>L)continue;let U=1+Math.floor(a()*3);for(let B=0;B<U;B++){let G=n.X[E]+(a()-.5)*v*1.2,V=n.Z[E]+(a()-.5)*b*1.2,H=n.heightAt(G,V);if(H<.05)continue;let te=1.2*T.scale*(.5+a()*1.1),oe=A.clone().lerp(new xe(r[R+et.alpine]>.5?"#8a8a86":"#c08060"),a()*.5).multiplyScalar(.8+a()*.3);c.rock.push({x:G,y:H-.1,z:V,sx:te,sy:te*(.6+a()),sz:te,rot:a()*6.28,color:oe})}}c.peak=[];let I=e.rocks.peaks||0;if(I>0){let x=[],{nx:E}=s;for(let B=E*3;B<h-E*3;B++){let G=s.elev[B];if(G<e.rocks.peakMinM||s.mask[B]<200)continue;let V=!0;for(let H of[-3,3,-3*E,3*E,-2-2*E,2+2*E,2-2*E,-2+2*E])if(s.elev[B+H]>G){V=!1;break}V&&x.push(B)}x.sort((B,G)=>s.elev[G]-s.elev[B]);let R=[],L=e.rocks.peakSpacingKm,U=new xe(e.rocks.peakColour||"#8e877c");for(let B of x){if(R.length>=I)break;let G=n.X[B],V=n.Z[B];if(R.some(Ie=>Math.hypot(Ie.x-G,Ie.z-V)<L))continue;let H=s.elev[B],te=(5+Math.min(1,(H-e.rocks.peakMinM)/1200)*9)*e.rocks.peakScale*(.8+a()*.4),oe=te*(1.5+a()*.5),fe=n.heightAt(G,V);c.peak.push({x:G,y:fe-oe*.15,z:V,sx:te,sy:oe,sz:te*(.8+a()*.4),rot:a()*6.28,color:U.clone().multiplyScalar(.85+a()*.3)}),R.push({x:G,z:V});for(let Ie=0;Ie<2;Ie++){let ze=a()*6.28,ye=te*(1.1+a()*.6),de=G+Math.cos(ze)*ye,Y=V+Math.sin(ze)*ye,ne=n.heightAt(de,Y);if(ne<.1)continue;let me=te*(.45+a()*.25);c.peak.push({x:de,y:ne-me*.1,z:Y,sx:me,sy:me*(.8+a()*.4),sz:me,rot:a()*6.28,color:U.clone().multiplyScalar(.8+a()*.3)})}}}let S=e.rocks.ridgePeaks||0;if(S>0){let{nx:x}=s,E=e.rocks.ridgeMinM??300,R=e.rocks.ridgeProminenceM??120,L=4,U=[-L,L,-L*x,L*x,-L-L*x,L+L*x,L-L*x,-L+L*x,-2*L,2*L,-2*L*x,2*L*x],B=[];for(let ye=x*2*L+2*L;ye<h-x*2*L-2*L;ye++){let de=s.elev[ye];if(de<E||s.mask[ye]<210||n.lakeType[ye])continue;let Y=s.elev;if(!(de>=Y[ye-2]&&de>=Y[ye+2]||de>=Y[ye-2*x]&&de>=Y[ye+2*x]||de>=Y[ye-2-2*x]&&de>=Y[ye+2+2*x]||de>=Y[ye+2-2*x]&&de>=Y[ye-2+2*x]))continue;let me=de;for(let k of U)me=Math.min(me,Y[ye+k]);let De=de-me;De<R||B.push([ye,De+(de-E)*.15])}B.sort((ye,de)=>de[1]-ye[1]);let G=e.rocks.ridgeSpacingKm??14,V=Math.max(G,20),H=new Map,te=(ye,de)=>Math.floor(ye/V)+","+Math.floor(de/V),oe=(ye,de,Y)=>{let ne=te(ye,de);H.has(ne)||H.set(ne,[]),H.get(ne).push([ye,de,Y])};for(let ye of c.peak)oe(ye.x,ye.z,ye.sx);let fe=new xe(e.rocks.peakColour||"#8e877c"),Ie=new xe("#9a6a4a"),ze=0;for(let[ye,de]of B){if(ze>=S)break;let Y=n.X[ye]+(a()-.5)*2,ne=n.Z[ye]+(a()-.5)*2,me=(2.4+Math.min(1,(de-R)/500)*4.5)*(e.rocks.ridgeScale??1)*(.8+a()*.4),De=Math.floor(Y/V),k=Math.floor(ne/V),he=!0;for(let q=-2;q<=2&&he;q++)for(let Z=-2;Z<=2&&he;Z++)for(let[ae,ce,ge]of H.get(De+q+","+(k+Z))||[])if(Math.hypot(ae-Y,ce-ne)<Math.max(G,(ge+me)*.75)){he=!1;break}if(!he)continue;let Me=n.heightAt(Y,ne);if(Me<.2)continue;let N=me*(1.25+a()*.5),J=ye*u,Q=fe.clone().lerp(Ie,Math.min(1,(r[J+et.desert]+r[J+et.scrub])*.9)).multiplyScalar(.82+a()*.3);c.peak.push({x:Y,y:Me-N*.15,z:ne,sx:me,sy:N,sz:me*(.75+a()*.45),rot:a()*6.28,color:Q}),oe(Y,ne,me),ze++}this.ridgeCount=ze}if(e.landmarks?.showNewLandmarks){let x=[[148.29,-35.61],[150.31,-33.73],[149.1245,-35.3081],[153.11,-30.3]].map(([E,R])=>ht(E,R));c.peak=c.peak.filter(E=>x.every(([R,L])=>Math.hypot(E.x-R,E.z-L)>E.sx*1.1+9))}this.peakItems=c.peak,this.counts={gum:c.gum.length,tropical:c.trop.length,shrub:c.shrub.length,rock:c.rock.length,peaks:c.peak.length};for(let x of["gum","trop","shrub"])c[x].length&&this.sets.push(ys(this.group,this.geos[x],this.treeMat,this.treeDepth,c[x],this.treeFade));if(c.peak.length){let x={value:new be(1e5,2e5)};this.peakMat=this.peakMat||Oi(new Lt({vertexColors:!0,roughness:.95,flatShading:!0}),x,{tint:!0}),this.peakDepth=this.peakDepth||zi(x),this.sets.push(ys(this.group,this.geos.peak,this.peakMat,this.peakDepth,c.peak,x,2e3))}c.rock.length&&this.sets.push(ys(this.group,this.geos.rock,this.rockMat,this.rockDepth,c.rock,this.rockFade))}update(e){for(let t of this.sets)t.update(e)}};var Sa=new xe;function _e(i,e){i=i.index?i.toNonIndexed():i;for(let r of Object.keys(i.attributes))r!=="position"&&r!=="normal"&&i.deleteAttribute(r);i.attributes.normal||i.computeVertexNormals();let t=i.attributes.position,n=t.count,s=new Float32Array(n*3);for(let r=0;r<n;r+=3){if(typeof e=="function"){let o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,l=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,a=(t.getZ(r)+t.getZ(r+1)+t.getZ(r+2))/3;Sa.set(e(o,l,a))}else Sa.set(e);for(let o=r;o<r+3&&o<n;o++)s[o*3]=Sa.r,s[o*3+1]=Sa.g,s[o*3+2]=Sa.b}return i.setAttribute("color",new it(s,3)),i}var Dt=i=>wn(i.filter(Boolean)),pt=(i,e,t,n=0,s=0,r=0,o=1)=>new sn(i,e,t,1,o,1).translate(n,s+e/2,r),pn=(i,e,t,n,s=0,r=0,o=0)=>new Ct(i,e,t,n).translate(s,r+t/2,o);var vp=(i,e)=>new aa(i.map(([t,n])=>new be(t,n)),e),mp=["#a9b6ba","#cfd2cc","#b9a68c","#8797a0","#ddd8ca","#a3a9a6","#c2b49a"];function nb(i){let e=new On(1,56,14,0,Math.PI*2,0,Math.PI/2),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s),o=t.getY(s),l=t.getZ(s),a=Math.atan2(l,r),c=1-.07*Math.pow(Math.abs(Math.sin(a*17+Math.sin(a*3)*.8)),4)*(1-o*.7);t.setXYZ(s,Math.sign(r)*Math.pow(Math.abs(r),.45)*1.8*i*c,Math.pow(Math.max(0,o),.22)*.348*i*2.6*(1-.12*r)*(1+.04*Math.sin(r*11+l*5))-.05*i,Math.sign(l)*Math.pow(Math.abs(l),.5)*.95*i*c)}let n=.348*i*2.6;return _e(e,(s,r)=>r>n*.82?"#b8552e":r<n*.12?"#a9472a":"#c4542a")}function ib(i){let e=Gt(7),t=[];for(let n=0;n<11;n++){let s=.45+e()*.6,r=new On(1,14,8,0,Math.PI*2,0,Math.PI/2).scale(s*i*.8,s*i*(1+e()*.8),s*i*.7).translate((e()-.5)*2.5*i,-.05,(e()-.5)*2.1*i);t.push(_e(r,n%3?"#b44a28":"#a8452a"))}return Dt(t)}function sb(i){let e=[_e(pt(2.4,.15,1.3,.4,-.08,.2),"#c9b08a")];return[[0,1],[.55,.85],[1.05,.7],[-.3,.6],[.3,.5]].forEach(([t,n],s)=>{let r=new On(1,10,6,0,Math.PI,0,Math.PI/2).scale(.45*n,1.1*n,.35*n).rotateX(0).rotateZ(-.35).rotateY(Math.PI/2).translate(t*.9,.07,s>2?.5:0);e.push(_e(r,"#f4f1ea"))}),Dt(e).scale(i,i,i)}function rb(i){let e=new er(1.4,.09,4,18,Math.PI).scale(1,.55,1),t=[_e(e,"#7f868e"),_e(pt(3.4,.08,.35,0,.31),"#7f868e")];return[-1.6,1.6].forEach(n=>t.push(_e(pt(.25,.7,.45,n,0),"#cdbb98"))),Dt(t).rotateY(Math.PI/2-.35).scale(i,i,i)}function ab(){let i=Gt(11),e=[];for(let t=0;t<8;t++){let n=.9+i()*.8;e.push(_e(new Ct(.18+i()*.1,.32,n,6).translate(t*.9-3.2+i()*.3,n/2-.4,1+i()*.8),(s,r)=>r>n*.45?"#e0c28a":"#c9a06a"))}return Dt(e).rotateY(.5)}function ob(){return Dt([_e(pt(2,.12,1.5,0,-.06),"#9fae78"),_e(pt(1.5,.2,1,0,0),"#e6dcc6"),_e(pt(1.1,.06,.7,0,.2),"#7f9a55"),_e(pt(.5,.05,.5,0,0,.9),"#a0583a"),_e(new Bt(.14,1.2,4).translate(0,.8,0),"#c9ccce"),_e(pt(.34,.2,.02,.17,1.15,0),"#23406b"),_e(pt(.12,.2,.025,.06,1.15,0),"#a8323a")])}function lb(){let i=new js;i.moveTo(0,0),i.lineTo(.95,0),i.quadraticCurveTo(1.05,.4,.85,.72),i.quadraticCurveTo(.65,.92,.5,.72),i.quadraticCurveTo(.62,.66,.62,.45),i.quadraticCurveTo(.55,.15,.1,.08),i.lineTo(0,.05);let e=new ra(i,{depth:3,steps:14,bevelEnabled:!1,curveSegments:4}).translate(-.5,-.04,-1.5),t=new On(1,12,6,0,Math.PI*2,0,Math.PI/2).scale(1.6,.75,2).translate(1.3,-.05,0);return Dt([_e(e,(n,s,r)=>{let o=Math.floor((r+1.5)/.22)%3;return s<.06?"#9a8a72":o===0?"#b5764a":o===1?"#cfb08a":"#8f8578"}),_e(t,"#a8957c")]).rotateY(.3)}function cb(){let i=Gt(23),e=[],t=[[1,0],[.99,.25],[.93,.55],[.8,.85],[.58,1.08],[.3,1.22],[0,1.26]];for(let n=0;n<15;n++){let s=.45+i()*.5,r=i()*6.283,o=Math.sqrt(i())*2.6,l=vp(t,9).scale(s,s*(1.1+i()*.5),s).translate(Math.cos(r)*o,-.06,Math.sin(r)*o*.8),a=s*1.4;e.push(_e(l,(c,h)=>Math.floor(h/a*7)%2?"#5d5248":"#c8743a"))}return Dt(e)}function hb(){let i=[[0,.03],[.32,.03]],e=5;for(let s=0;s<e;s++){let r=.32+s*.13,o=.03+(s+1)*.06;i.push([r,o],[r+.13,o])}i.push([1.3,-.05]);let t=vp(i,18).scale(1.6,1,1),n=[_e(t,(s,r,o)=>{let l=Math.hypot(s/1.6,o);return l<.33?"#5f5a52":l>.98?"#a5865e":Math.floor((l-.32)/.13)%2?"#b88552":"#cfa874"})];return[[.5,.2],[-.7,.33],[.2,-.75]].forEach(([s,r],o)=>n.push(_e(pt(.09,.06,.06,s,.09+o*.07,r),"#e0b030"))),n.push(_e(pt(.06,.45,.06,2,0),"#6f6a64"),_e(pt(.3,.2,.2,1.85,0),"#c9c2b4")),Dt(n)}function ub(){let i=[];for(let e=0;e<4;e++)i.push(_e(new Bt(.32,.38,4).rotateY(Math.PI/4).scale(1,1,4).translate(e*.75-1.1,.14,.4),e%2?"#9a4426":"#b0552e"));i.push(_e(pt(3.4,.05,.12,0,.12,-.35),"#d9c9a0"));for(let e of[-.8,.8])i.push(_e(pt(.14,.7,.14,e,0,-.9),"#c9a65b"),_e(pt(.12,.08,1,e,.65,-1.2),"#c9a65b"));return i.push(_e(pt(1,.25,.5,2.2,0,.6),"#c9c2b4")),Dt(i)}function db(){return Dt([_e(pt(2.6,.25,.5,0,-.08),"#7a1f2a"),_e(pt(2.6,.06,.5,0,.17),"#8a8f96"),_e(pt(.35,.35,.42,-1,.2),"#f2eee4"),_e(pt(.08,.2,.08,-1.05,.55),"#2a2a2a"),...[-.4,.2,.8].map(i=>_e(pt(.4,.08,.36,i,.2),"#b0552e"))])}function fb(){let i=[];for(let e=0;e<7;e++){let t=-.6+e*.2;i.push(_e(pt(.32,.75,.16,0,-.2).rotateY(-t).translate(Math.sin(t)*1.2,0,Math.cos(t)*1.2-1.2),"#cfcac0"))}i.push(_e(new Ct(1.15,1.15,.7,14,1,!1,Math.PI*.62,Math.PI*.76).translate(0,0,-1.35),"#3f8f9a"));for(let e of[-.25,0,.25])i.push(_e(new Ct(.035,.035,1,5).rotateX(1.2).translate(e,.12,.45),"#8a8f96"));return i.push(_e(pt(1,.28,.4,0,-.05,.95),"#d9d2c4"),_e(pt(1,.06,.4,0,.23,.95),"#8a5a3a")),Dt(i)}function gp(i="#23406b"){return Dt([_e(new Ci(.35,0).scale(1,.6,1).translate(0,.05,0),"#8e877c"),_e(new Ci(.2,0).translate(.05,.32,0),"#a39b8e"),_e(pn(.035,.035,1.6,5,0,.3),"#e8e0cc"),_e(pt(.6,.36,.03,.3,1.52),i),_e(pt(.2,.14,.035,.12,1.72),"#e8e0cc")])}function pb(){let i=Gt(31),e=[],t=["#2f5a2a","#3f6f30","#4f7a35","#365f2c"];for(let n=0;n<12;n++){let s=i()*6.283,r=Math.sqrt(i())*1.8,o=Math.cos(s)*r,l=Math.sin(s)*r,a=.9+i()*.9;e.push(_e(pn(.05,.08,a*.65,5,o,0),"#6a5238")),e.push(_e(new dn(.45+i()*.25,0).scale(1.2,.75,1.2).translate(o,a*.8,l),t[n%4])),e.push(_e(new dn(.3,0).translate(o+.25,a*.68,l+.1),t[(n+1)%4]))}return e.push(_e(pt(.5,.06,.12,2,0,.8),"#5a6a3a"),_e(pt(.18,.05,.08,2.32,0,.8),"#5a6a3a")),Dt(e)}function mb(){let e=new er(.7,.2,7,12,2.1).rotateZ(-Math.PI/2-1.05).translate(0,.95,0);return Dt([_e(pt(1.4,.18,.6,0,-.05),"#c9b08a"),_e(e,"#e8c440"),_e(new Bt(.07,.2,5).rotateZ(-1).translate(.62,.64,0),"#5a4228"),_e(new Bt(.07,.2,5).rotateZ(1).translate(-.62,.64,0),"#5a4228")])}function gb(){return Dt([_e(pn(.12,.19,1,10,0,-.05),"#f4f1ea"),_e(pn(.17,.17,.04,10,0,.95),"#3a3a3a"),_e(pn(.1,.1,.14,8,0,.99),"#f2d27a"),_e(new On(.11,8,4,0,Math.PI*2,0,Math.PI/2).translate(0,1.13,0),"#a03a2a"),_e(pt(.45,.2,.3,.45,-.05,.1),"#f4f1ea"),_e(new Bt(.34,.16,4).rotateY(Math.PI/4).scale(1,1,.7).translate(.45,.23,.1),"#a03a2a")])}function yp(i){let e=Gt(i?41:43),t=[];t.push(_e(pn(2.3,2.5,.06,16,0,-.03),"#8fd6c4")),t.push(_e(pn(1,1.3,.12,9,.5,-.03,.3),"#e8d9b0"));let n=["#e07a8a","#e0a050","#c8a0d0","#d86a5a","#f0c070","#8fc8b0"],s=i?16:9;for(let r=0;r<s;r++){let o=e()*6.283,l=.6+e()*1.4,a=Math.cos(o)*l,c=Math.sin(o)*l,h=n[r%n.length],u=r%3;if(u===0)for(let d=0;d<3;d++)t.push(_e(new Bt(.06,.45+e()*.3,5).rotateZ((e()-.5)*.8).rotateX((e()-.5)*.8).translate(a+(e()-.5)*.2,.2,c+(e()-.5)*.2),h));else u===1?t.push(_e(new On(.22+e()*.12,8,4,0,Math.PI*2,0,Math.PI/2).translate(a,0,c),h)):t.push(_e(new Ct(.28,.28,.03,9).rotateX(Math.PI/2).rotateY(e()*3).translate(a,.28,c),h))}return Dt(t)}function yb(){let i=[_e(pt(2.2,.35,1.2,0,-.1,.4),"#9a7a56")];return[[-.5,.75],[0,.95],[.5,.8]].forEach(([e,t])=>{i.push(_e(new Ct(.1,.2,t,6).translate(e,.25+t/2,-.25),(n,s)=>s>.25+t*.7?"#d8b07a":"#c9a070"))}),Dt(i)}function xb(i,{n:e=9,h:t=7,r:n=3.2,extras:s=""}={}){let r=Gt(i),o=[];o.push(_e(pn(n*1.3,n*1.45,.45,6,0,-.3),"#b9a07a")),o.push(_e(pn(n*1.22,n*1.3,.06,6,0,.15),"#d8ccb0"));let l=[];for(let a=0;a<e;a++){let c=a*2.39996+r()*.4,h=n*.85*Math.sqrt((a+.4)/e),u=Math.cos(c)*h,d=Math.sin(c)*h*.85,f=t*(1-.55*(h/n))*(.65+r()*.35),p=.75+r()*.5;l.push({x:u,z:d,hh:f,w:p})}return l.sort((a,c)=>c.hh-a.hh),l.forEach((a,c)=>{let h=new xe(mp[Math.floor(r()*mp.length)]),u=h.clone().multiplyScalar(.72),d=Math.max(2,Math.round(a.hh/.9)),f=.2,p=pt(a.w,a.hh,a.w*(.75+r()*.4),0,f,0,d).rotateY(r()*.5).translate(a.x,0,a.z);o.push(_e(p,(m,v)=>Math.floor((v-f)/a.hh*d)%2?u.getHex():h.getHex()));let y=f+a.hh,g=r();c===0&&s!=="melbourne"?o.push(_e(pn(.03,.05,a.hh*.22,4,a.x,y,a.z),"#d9d2c4")):g<.3?o.push(_e(new Bt(a.w*.68,a.w*.7,4).rotateY(Math.PI/4).translate(a.x,y+a.w*.35,a.z),h.clone().multiplyScalar(.85).getHex())):g<.55&&o.push(_e(pt(a.w*.6,a.hh*.12,a.w*.6,a.x,y,a.z),h.getHex())),s==="melbourne"&&c===0&&o.push(_e(pt(a.w*1.01,a.hh*.1,a.w*.8,a.x,y-a.hh*.1,a.z),"#d9b55a"))}),s==="sydney"&&(o.push(_e(pn(.16,.2,t*1.25,6,-n*.25,.2,n*.1),"#d9d2c4")),o.push(_e(pn(.55,.45,.6,8,-n*.25,.2+t*1,n*.1),"#d9b55a")),[[0,1],[.55,.85],[1.05,.7],[-.4,.6]].forEach(([a,c])=>o.push(_e(new On(1,8,5,0,Math.PI,0,Math.PI/2).scale(.7*c,1.7*c,.55*c).rotateZ(-.35).rotateY(Math.PI/2).translate(a*1.1+n*.25,.2,-n*1.02),"#f4f1ea")))),s==="melbourne"&&o.push(_e(new Bt(.4,2.6,6).translate(n*.55,1.5,n*.75),"#e8e0cc")),s==="canberra"&&o.push(_e(pn(.12,.25,t*1.1,6,n*.5,.2,-n*.3),"#e8e0cc"),_e(pn(.45,.35,.5,8,n*.5,.2+t*.75,-n*.3),"#cfcac0")),Dt(o)}function vb(i,{stone:e="#8e877c",snow:t=!1,n=4}={}){let s=Gt(i),r=[],o=new xe(e);for(let l=0;l<n;l++){let a=l===Math.floor(n/2)?1:.55+s()*.35,c=3.2*a*(.9+s()*.2),h=7*a,u=new Bt(c,h,5,2).translate(0,h/2,0),d=u.attributes.position;for(let y=0;y<d.count;y++){let g=d.getY(y);if(g>.05&&g<h*.95){let m=1+(s()-.5)*.3;d.setX(y,d.getX(y)*m),d.setZ(y,d.getZ(y)*m)}}u.rotateY(s()*6.28).translate((l-(n-1)/2)*3.6+(s()-.5)*1.2,-h*.08,(s()-.5)*2.5);let f=o.clone().multiplyScalar(.85+s()*.25),p=f.clone().multiplyScalar(.8);r.push(_e(u,(y,g)=>t&&g>h*.62?"#f4f1ea":g<h*.3?p.getHex():f.getHex()))}return Dt(r)}var _b=[["Atherton Tableland",145.55,-17.4,70,"#7d7f6a",!1,3],["Central Highlands",147.9,-21.6,70,"#8a7f6c",!1,3],["New England",151.7,-30.4,80,"#848275",!1,4],["Barrington Tops",151.4,-32,30,"#848275",!1,3],["Snowy Mountains",148.3,-36.3,75,"#8e877c",!0,5],["Victorian Alps",146.8,-37.1,15,"#8e877c",!0,4],["Flinders Ranges",138.7,-31.3,75,"#9a6a4a",!1,4],["MacDonnell Ranges",132.9,-23.65,0,"#a0583a",!1,5],["Hamersley Range",118.2,-22.4,15,"#9a4a32",!1,4],["Tasmanian Highlands",146.1,-41.9,60,"#8e877c",!0,4]],xp=Je.smoothstep,mu=64,Ea=class{constructor(e,t){this.scene=e,this.T=t,this.group=new Ut,e.add(this.group),this.uIcon={value:Array.from({length:mu*2},()=>new Rt(0,-1e4,0,0))};let n=s=>{s.uniforms.uIcon=this.uIcon,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
          attribute float aIcon; uniform vec4 uIcon[${mu*2}];
          vec3 _icRot(vec3 v, vec2 cs) { return vec3(cs.x * v.x + cs.y * v.z, v.y, -cs.y * v.x + cs.x * v.z); }`).replace("#include <beginnormal_vertex>",`vec3 objectNormal = _icRot(normal, uIcon[int(aIcon) * 2 + 1].xy);
          #ifdef USE_TANGENT
            vec3 objectTangent = vec3(tangent.xyz);
          #endif`).replace("#include <begin_vertex>",`vec4 _ic = uIcon[int(aIcon) * 2];
          vec3 transformed = _icRot(position * _ic.w, uIcon[int(aIcon) * 2 + 1].xy) + _ic.xyz;`)};this.mat=new Lt({vertexColors:!0,roughness:.85,metalness:.02,flatShading:!0}),this.mat.onBeforeCompile=n,this.depth=new Ii({depthPacking:ar}),this.depth.onBeforeCompile=n,this.icons=[],this.mesh=null,this.props=null}_land(e,t,n=20){let s=this.T,r=s.G,[o,l]=ht(e,t),a=null,c=1e9;for(let h=-n;h<=n;h+=2)for(let u=-n;u<=n;u+=2){let d=s.indexAt(o+u,l+h);if(d<0||r.mask[d]<210)continue;let f=u*u+h*h;f<c&&(c=f,a=[o+u,l+h])}return a||[o,l]}_high(e,t,n){let s=this.T,r=s.G,[o,l]=ht(e,t),a=[o,l],c=-1e9;for(let h=-n;h<=n;h+=3)for(let u=-n;u<=n;u+=3){if(u*u+h*h>n*n)continue;let d=s.indexAt(o+u,l+h);d<0||r.mask[d]<220||r.elev[d]>c&&(c=r.elev[d],a=[o+u,l+h])}return a}rebuild(e){this.mesh&&(this.group.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh=null),this.icons=[];let t=e.landmarks,n=this.T,s=e.cities.heroSkyline||{},r=e.rocks,o=[],l=[],a=(m,v,b,_)=>{let T=o.indexOf(m);T<0&&(o.push(m),T=o.length-1);let A=_.y!==void 0?_.y:n.heightAt(v,b)-(_.sink||.05);l.push({gi:T,pos:new O(v,A,b),rot:_.rot||0,k:_.k||1e9,max:_.max||1,appear:_.appear||null,vanish:_.vanish||null,kind:_.kind||"landmark",near:_.near??1})},c=(m,v)=>ht(m,v),h=t.farFadeKm||2600,u=[h*.8,h*1.1],d=[h*.3,h*.45],f=t.uluruScale;{let[m,v]=c(131.0369,-25.3444);a(nb(f),m,v,{rot:.25,sink:.05,k:420,max:14})}{let[m,v]=c(130.73,-25.3);a(ib(f),m,v,{sink:.05,k:600,max:4,vanish:[1500,2300]})}if(t.showOperaHouse){let m=e.cities.scale*1.3*1.8,v=Dt([sb(m),rb(e.cities.scale*1.2*1.8).translate(-5.2,.15,-1.8)]),b=this._land(151.262,-33.832,6);a(v,b[0],b[1],{sink:.05,k:160,max:3,vanish:[650,950]})}if(t.showTwelveApostles){let[m,v]=c(143.105,-38.665);a(ab(),m,v,{y:0,near:1.6,k:240,max:6,vanish:u})}if(t.showNewLandmarks){let m;m=this._land(149.1245,-35.3081),a(ob(),m[0],m[1],{rot:.7,near:2.6,k:260,max:6,vanish:u}),m=this._land(118.897,-32.444),a(lb(),m[0],m[1],{near:2.4,k:260,max:8,vanish:u}),m=this._land(128.4,-17.48),a(cb(),m[0],m[1],{near:2.4,k:350,max:9}),m=this._land(121.505,-30.777),a(hb(),m[0],m[1],{rot:.6,near:3.6,k:300,max:5,vanish:u}),m=this._land(118.5753,-20.3106,10),a(ub(),m[0],m[1],{rot:.1,near:2.2,k:240,max:5,vanish:[h*.6,h*.85]});{let[v,b]=c(118.6,-20.22);a(db(),v,b,{y:.02,rot:.1,near:2.2,k:240,max:5,vanish:[h*.6,h*.85]})}m=this._land(148.29,-35.61),a(fb(),m[0],m[1],{rot:-.4,sink:.2,near:4,k:180,max:2.5,vanish:d});for(let[v,b,_]of[[148.2633,-36.4559,"#23406b"],[145.951,-41.684,"#1f5a3a"]]){let[T,A]=c(v,b),P=null;for(let I of this.props?.peakItems||[])Math.hypot(I.x-T,I.z-A)<Math.max(8,I.sx*.9)&&(!P||I.y+I.sy>P.y+P.sy)&&(P=I);P?a(gp(_),P.x,P.z,{y:P.y+P.sy*.97,near:2.8,k:160,max:3,vanish:d}):a(gp(_),T,A,{near:2.8,k:160,max:3,vanish:d})}m=this._land(145.42,-16.17),a(pb(),m[0],m[1],{near:3,k:200,max:4,vanish:[h*.45,h*.65]}),m=this._land(153.11,-30.3,8),a(mb(),m[0],m[1],{rot:.4,near:3,k:120,max:3,vanish:d}),m=this._land(153.57,-28.64,14),a(gb(),m[0],m[1],{near:3,k:120,max:3,vanish:d}),m=this._land(150.31,-33.73),a(yb(),m[0],m[1],{rot:.2,near:3,k:120,max:2.5,vanish:d})}if(t.showReef){{let[v,b]=c(146.1,-16.7);a(yp(!0),v,b,{y:.05,near:2.5,k:220,max:10})}let m=yp(!1);for(let[v,b]of[[149.3,-19.75],[151.9,-23.45],[145.6,-14.9]]){let[_,T]=c(v,b);a(m,_,T,{y:.05,rot:v,near:2.2,k:220,max:6,vanish:u})}}if(s.enabled){let m=e.cities,v=m.fadeStartKm,b=m.fadeEndKm,_=[v*.85,v+(b-v)*.6],T=[["Sydney",1,{n:11,h:7.5,extras:"sydney"},1],["Melbourne",2,{n:10,h:7,extras:"melbourne"},1],["Brisbane",3,{n:8,h:6.2},.92],["Perth",4,{n:7,h:5.5},.8],["Adelaide",5,{n:6,h:4.2},.72]];s.capitals&&T.push(["Darwin",6,{n:4,h:3.2,r:2.4},.6],["Hobart",7,{n:4,h:3,r:2.4},.6],["Canberra",8,{n:4,h:3,r:2.6,extras:"canberra"},.62]);for(let[A,P,I,S]of T){let x=(n.G.places||[]).find(L=>L.name===A);if(!x)continue;let E=this._land(x.lon,x.lat,10),R=S<.7;a(xb(P,I),E[0],E[1],{kind:"skyline",sink:.05,near:S,k:230,max:30,appear:_,vanish:R?[h*1.3,h*1.7]:null})}}r.rangeIcons&&_b.forEach(([,m,v,b,_,T,A],P)=>{let[I,S]=this._high(m,v,45);a(vb(100+P,{stone:_,snow:T,n:A}),I,S,{kind:"range",rot:b*Math.PI/180,sink:.3,k:450,max:12,appear:[700,1300]})}),l.length=Math.min(l.length,mu);let p=l.map((m,v)=>{let b=o[m.gi].clone(),_=b.attributes.position.count;return b.setAttribute("aIcon",new it(new Float32Array(_).fill(v),1)),b}),y=wn(p);for(let m of p)m.dispose();for(let m of o)m.dispose();let g=new St(y,this.mat);g.customDepthMaterial=this.depth,g.castShadow=!0,g.receiveShadow=!0,g.frustumCulled=!1,g.name="hero-ornaments",this.group.add(g),this.mesh=g,this.icons=l,this.S=e,this.tris=y.attributes.position.count/3;for(let m of this.uIcon.value)m.set(0,-1e4,0,0);this._lastDist=-1}update(e){if(!this.mesh||Math.abs(e-this._lastDist)<.01)return;this._lastDist=e;let t=this.S,n=t.landmarks,s=t.cities.heroSkyline||{},r=t.rocks,o=n.heroIcons!==!1,l=this.uIcon.value;this.icons.forEach((a,c)=>{let h=n.heroGrowth??1,u=n.heroScale??1;a.kind==="skyline"&&(h=s.growth??1,u=s.size??1),a.kind==="range"&&(h=1,u=r.rangeIconScale??1);let d=o?Je.clamp(e/a.k,1,Math.max(1,1+(a.max-1)*h)):1,f=a.kind==="landmark"?1+(d-1)*u:d*u;a.appear&&(f*=xp(e,a.appear[0],a.appear[1])),a.vanish&&o&&(f*=1-xp(e,a.vanish[0],a.vanish[1])),f*=a.near,f<.02&&(f=0),l[c*2].set(a.pos.x,a.pos.y,a.pos.z,f),l[c*2+1].set(Math.cos(a.rot),Math.sin(a.rot),0,0)})}};var bb=["#9fb8c8","#c9d3da","#b9a48a","#7f98ab","#dfe3e6","#a9b4bd"],gu=["#c46a4a","#d9d2c4","#8a8f96","#b5785a","#e2dccf"];function Mb(){let i=[],e=(t,n,s)=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv");let r=t.attributes.position.count,o=new xe(n),l=new Float32Array(r*3),a=new Float32Array(r);for(let c=0;c<r;c++)l[c*3]=o.r,l[c*3+1]=o.g,l[c*3+2]=o.b,a[c]=s;return t.setAttribute("color",new it(l,3)),t.setAttribute("aTint",new it(a,1)),t};return i.push(e(new sn(1,.6,.75).translate(0,.3,0),"#ece2c8",0)),i.push(e(new Bt(.78,.5,4,1).rotateY(Math.PI/4).scale(1,1,.78).translate(0,.85,0),"#ffffff",1)),wn(i)}var Kl=class{constructor(e,t){this.scene=e,this.T=t,this.group=new Ut,e.add(this.group),this.fade={value:new be(900,1700)},this.glow={value:1},this.geo=new sn(1,1,1).translate(0,.5,0),this.geo.deleteAttribute("uv"),this.mat=Oi(new Lt({roughness:.55,metalness:.1,emissive:0}),this.fade,{windows:{glow:this.glow}}),this.depth=zi(this.fade),this.house=Mb(),this.houseMat=Oi(new Lt({vertexColors:!0,roughness:.8,flatShading:!0,emissive:0}),this.fade,{tint:!0,windows:{glow:this.glow}}),this.sets=[]}_land(e,t){let n=this.T.indexAt(e,t);return n>=0&&this.T.G.mask[n]>150&&!this.T.lakeType[n]}rebuild(e){for(let a of this.sets)a.dispose();this.sets=[];let t=e.cities,n=[],s=[];this.fade.value.set(t.fadeStartKm,t.fadeEndKm),this.glow.value=t.windowGlow;let r=Gt(99),o=a=>new xe(a[Math.floor(r()*a.length)]),l=t.scale;for(let a of this.T.G.places||[]){let[c,h]=ht(a.lon,a.lat),u=0,d=0,f=3,p=20;a.tier==="metropolis"?(u=a.name==="Brisbane"?t.brisbaneTowers:t.metroTowers,d=t.suburbs*(a.name==="Brisbane"?.7:1),f=4.5,p=30):a.tier==="capital"?(u=t.capitalTowers*(a.name==="Perth"||a.name==="Adelaide"?1.2:.6),d=t.suburbs*.35,f=3,p=16):a.tier==="city"?(u=4,d=t.townHouses*4,f=2,p=7):(d=t.townHouses,p=3.2,f=1);let y=0;for(let T=0;T<u*4&&y<u;T++){let A=Math.sqrt(-2*Math.log(1-r()*.999))*f*.55*l,P=r()*6.283,I=c+Math.cos(P)*A,S=h+Math.sin(P)*A;if(!this._land(I,S))continue;let x=this.T.heightAt(I,S),E=Math.exp(-(A*A)/(2*(f*l)**2)),R=t.towerHeightKm*l*(.25+.75*E)*(.45+r()*.75),L=(.45+r()*.5)*l;n.push({x:I,y:x-.05,z:S,sx:L,sy:R,sz:L*(.7+r()*.6),rot:r()*.3,color:o(bb)}),y++}y=0;let g=r()*.8,m=Math.cos(g),v=Math.sin(g),b=1.35*l,_=new Set;for(let T=0;T<d*4&&y<d;T++){let A=Math.sqrt(r())*p*l,P=r()*6.283,I=Math.round(Math.cos(P)*A/b),S=Math.round(Math.sin(P)*A/b);if(Math.hypot(I,S)*b<f*l*.6&&u>0||_.has(I+","+S))continue;_.add(I+","+S);let x=c+(I*m-S*v)*b,E=h+(I*v+S*m)*b;if(!this._land(x,E))continue;let R=this.T.heightAt(x,E),L=(.55+r()*.4)*l*(a.tier==="town"?.8:1);t.roofs?s.push({x,y:R-.05,z:E,sx:L*.9,sy:L*(.8+r()*.4),sz:L*.9,rot:-g+(r()<.3?1.57:0),color:o(t.roofColours||gu)}):n.push({x,y:R-.05,z:E,sx:L,sy:(.25+r()*.45)*l,sz:L*(.6+r()*.5),rot:-g,color:o(gu)}),y++}}if(t.hamlets>0){let a=this.T,c=a.G,h=a.weights,u=a.N,d=0;for(let f=0;f<t.hamlets*40&&d<t.hamlets;f++){let p=Math.floor(r()*u);if(c.mask[p]<200||a.lakeType[p])continue;let y=p*8,g=h[y+et.farm]*1+h[y+et.bush]*.45+h[y+et.coast]*.6+h[y+et.tropical]*.25+h[y+et.scrub]*.25+h[y+et.desert]*.03+h[y+et.alpine]*.15;if(r()>g)continue;let m=1+Math.floor(r()*(r()<.3?6:3)),v=r()*6.28;for(let b=0;b<m;b++){let _=a.X[p]+(r()-.5)*2.4*l,T=a.Z[p]+(r()-.5)*2.4*l;if(!this._land(_,T))continue;let A=(.55+r()*.35)*l*1.15;s.push({x:_,y:a.heightAt(_,T)-.05,z:T,sx:A,sy:A*(.8+r()*.4),sz:A,rot:v+(r()<.5?0:1.57),color:o(t.roofColours||gu)})}d++}}this.count=n.length+s.length,n.length&&this.sets.push(ys(this.group,this.geo,this.mat,this.depth,n,this.fade,500)),s.length&&this.sets.push(ys(this.group,this.house,this.houseMat,this.depth,s,this.fade,500))}update(e){for(let t of this.sets)t.update(e)}};var fr=class{constructor(e,t,n,{stepKm:s=4,lift:r=.25,order:o=2}={}){this.T=t,this.lines=n,this.stepKm=s,this.lift=r,this.width={value:3},this.mat=new Bn({color:16777215,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.mat.onBeforeCompile=l=>{l.uniforms.uWidth=this.width,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; uniform float uWidth;`).replace("#include <begin_vertex>","vec3 transformed = position + vec3(aN.x, 0.0, aN.y) * aN.z * uWidth;")},this.mesh=new St(new Tt,this.mat),this.mesh.renderOrder=o,this.mesh.frustumCulled=!1,e.add(this.mesh)}rebuild(){let e=[],t=[],n=[];for(let r of this.lines){let o=[];for(let c=0;c<r.length-1;c++){let[h,u]=ht(r[c][0],r[c][1]),[d,f]=ht(r[c+1][0],r[c+1][1]),p=Math.hypot(d-h,f-u),y=Math.max(1,Math.ceil(p/this.stepKm));for(let g=0;g<y;g++)o.push([h+(d-h)*g/y,u+(f-u)*g/y])}let l=r[r.length-1];if(o.push(ht(l[0],l[1])),o.length<2)continue;let a=e.length/3;for(let c=0;c<o.length;c++){let h=o[Math.max(0,c-1)],u=o[Math.min(o.length-1,c+1)],d=u[0]-h[0],f=u[1]-h[1],p=Math.hypot(d,f)||1;d/=p,f/=p;let y=Math.max(.05,this.T.heightAt(o[c][0],o[c][1]))+this.lift;for(let g of[-1,1])e.push(o[c][0],y,o[c][1]),t.push(-f,d,g);if(c>0){let g=a+(c-1)*2;n.push(g,g+1,g+2,g+1,g+3,g+2)}}}let s=new Tt;s.setAttribute("position",new ct(e,3)),s.setAttribute("aN",new ct(t,3)),s.setIndex(n),this.mesh.geometry.dispose(),this.mesh.geometry=s}set(e,t,n){this.mat.color.set(e),this.mat.opacity=t,this.width.value=n}};var Zl=class{constructor(e,t,n,s){this.cam=e,this.dom=t,this.getS=n,this.bounds=s,this.target=new O(150,0,100),this.goal=this.target.clone(),this.dist=4200,this.goalDist=4200,this.yaw=0,this.goalYaw=0,this.tiltOffset=0,this.goalTilt=0,this.keys=new Set,this.ray=new os,this.plane=new An(new O(0,1,0),0),this.mouse=new be,this.mouseIn=!1,this.drag=null,this.onClick=null,this.touches=new Map,this.multi=null,this.gesture=null,this.hold={yaw:0,tilt:0,zoom:0},t.addEventListener("gesturestart",r=>{r.preventDefault(),this.gesture={dist:this.goalDist,yaw:this.goalYaw,rot:r.rotation||0}}),t.addEventListener("gesturechange",r=>{if(r.preventDefault(),!this.gesture)return;let o=this.getS().camera;this.goalDist=Je.clamp(this.gesture.dist/Math.max(.2,r.scale),o.minDistKm,o.maxDistKm),o.trackpadRotate!==!1&&(this.goalYaw=this.gesture.yaw+Je.degToRad((r.rotation||0)-this.gesture.rot))}),t.addEventListener("gestureend",r=>{r.preventDefault(),this.gesture=null}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("pointerdown",r=>this._down(r)),window.addEventListener("pointermove",r=>this._move(r)),window.addEventListener("pointerup",r=>this._up(r)),t.addEventListener("wheel",r=>this._wheel(r),{passive:!1}),t.addEventListener("pointerenter",()=>this.mouseIn=!0),t.addEventListener("pointerleave",()=>this.mouseIn=!1),window.addEventListener("keydown",r=>{r.target instanceof HTMLInputElement||this.keys.add(r.key.toLowerCase())}),window.addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear())}_ndc(e){let t=this.dom.getBoundingClientRect();return new be((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}_ground(e){this.ray.setFromCamera(e,this.cam);let t=new O;return this.ray.ray.intersectPlane(this.plane,t)?t:null}_down(e){if(e.pointerType==="touch"&&(this.touches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.touches.size>=2)){this.drag=null,this._startMulti();return}let t=this._ndc(e),n=e.button===2||e.button===1||e.shiftKey||e.altKey||e.ctrlKey||e.metaKey;this.drag={button:n?2:0,x:e.clientX,y:e.clientY,moved:0,start:this._ground(t),ndc:t,yaw:this.goalYaw,tilt:this.goalTilt},this.dom.setPointerCapture?.(e.pointerId)}_startMulti(){let[e,t]=[...this.touches.values()];this.multi={d:Math.hypot(e.x-t.x,e.y-t.y)||1,ang:Math.atan2(t.y-e.y,t.x-e.x),my:(e.y+t.y)/2,mx:(e.x+t.x)/2,dist:this.goalDist,yaw:this.goalYaw,tilt:this.goalTilt,start:this._ground(this._ndcXY((e.x+t.x)/2,(e.y+t.y)/2))}}_ndcXY(e,t){return this._ndc({clientX:e,clientY:t})}_moveMulti(){let e=this.getS().camera,t=this.multi,[n,s]=[...this.touches.values()],r=Math.hypot(n.x-s.x,n.y-s.y)||1,o=Math.atan2(s.y-n.y,s.x-n.x),l=(n.x+s.x)/2,a=(n.y+s.y)/2;this.goalDist=Je.clamp(t.dist*(t.d/r),e.minDistKm,e.maxDistKm),this.goalYaw=t.yaw+(o-t.ang);let c=a-t.my;if(Math.abs(r-t.d)<40&&Math.abs(c)>30&&Math.abs(l-t.mx)<Math.abs(c)*.5)this.goalTilt=Je.clamp(t.tilt+c*.003,-.6,.6);else if(t.start){let h=this._ground(this._ndcXY(l,a));if(h){let u=t.start.clone().sub(h);u.y=0,this.goal.add(u),this.target.add(u),this._clamp(),this._place()}}}_move(e){if(e.pointerType==="touch"&&this.touches.has(e.pointerId)&&(this.touches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.multi&&this.touches.size>=2)){this._moveMulti();return}let t=this._ndc(e);if(this.mouse.copy(t),!this.drag)return;let n=this.drag;if(n.moved=Math.max(n.moved,Math.hypot(e.clientX-n.x,e.clientY-n.y)),n.button===0&&n.start){let s=this._ground(t);if(s){let r=n.start.clone().sub(s);r.y=0,this.goal.add(r),this.target.add(r),this._clamp(),this._place()}}else(n.button===2||n.button===1)&&(this.goalYaw=n.yaw-(e.clientX-n.x)*.005,this.goalTilt=Je.clamp(n.tilt+(e.clientY-n.y)*.003,-.6,.6))}_up(e){if(e.pointerType==="touch"&&(this.touches.delete(e.pointerId),this.multi)){this.touches.size<2&&(this.multi=null),this.drag=null;return}this.drag&&this.drag.moved<5&&this.drag.button===0&&this.onClick&&this.onClick(this._ndc(e)),this.drag=null}_isTrackpad(e){return e.deltaMode!==0?!1:e.deltaX!==0?!0:typeof e.wheelDeltaY=="number"&&e.wheelDeltaY!==0?e.wheelDeltaY!==-3*e.deltaY?!1:Math.abs(e.wheelDeltaY)%120!==0||Math.abs(e.deltaY)<40:Math.abs(e.deltaY)<40}_wheel(e){e.preventDefault();let t=this.getS().camera;if(!e.ctrlKey&&t.trackpadPan!==!1&&this._isTrackpad(e)){if(e.shiftKey||e.altKey){this.goalYaw-=e.deltaX*.004,this.goalTilt=Je.clamp(this.goalTilt+e.deltaY*.002,-.6,.6);return}let l=this.dist*.0011*t.panSpeed,a=Math.cos(this.yaw),c=Math.sin(this.yaw);this.goal.x+=(e.deltaX*a+e.deltaY*c)*l,this.goal.z+=(-e.deltaX*c+e.deltaY*a)*l,this._clamp();return}let n=e.ctrlKey?e.deltaY*4:e.deltaY,s=Math.exp(Math.sign(n)*Math.min(Math.abs(n),120)*.0018*t.zoomSpeed),r=this.goalDist;this.goalDist=Je.clamp(this.goalDist*s,t.minDistKm,t.maxDistKm);let o=this._ground(this._ndc(e));if(o&&this.goalDist<r){let l=1-this.goalDist/r;this.goal.x+=(o.x-this.goal.x)*l*.9,this.goal.z+=(o.z-this.goal.z)*l*.9,this._clamp()}}_clamp(){let e=this.bounds,t=100;this.goal.x=Je.clamp(this.goal.x,e.x0+t,e.x1-t),this.goal.z=Je.clamp(this.goal.z,e.z0+t,e.z1-t)}flyTo(e,t,n,s=null){this.goal.set(e,0,t),this._clamp(),n&&(this.goalDist=n),s!==null&&(this.goalYaw=s)}nudge(e,t){let n=this.getS().camera;e==="yaw"?this.goalYaw+=t*Math.PI/8:e==="tilt"?this.goalTilt=Je.clamp(this.goalTilt+t*.15,-.6,.6):e==="zoom"?this.goalDist=Je.clamp(this.goalDist*(t>0?.7:1/.7),n.minDistKm,n.maxDistKm):e==="north"&&(this.goalYaw=Math.round(this.goalYaw/(Math.PI*2))*Math.PI*2,this.goalTilt=0)}snap(){this.target.copy(this.goal),this.dist=this.goalDist,this.yaw=this.goalYaw,this.tiltOffset=this.goalTilt,this._place()}tiltFor(e){let t=this.getS().camera,n=(Math.log(e)-Math.log(t.minDistKm))/(Math.log(t.maxDistKm)-Math.log(t.minDistKm)),s=Je.lerp(t.tiltNearDeg,t.tiltFarDeg,Je.clamp(n,0,1)**.8);return Je.clamp(Je.degToRad(s)+this.tiltOffset,.25,1.5)}update(e){let t=this.getS().camera,n=this.dist*.9*t.panSpeed*e,s=0,r=0;if((this.keys.has("w")||this.keys.has("arrowup"))&&(r-=1),(this.keys.has("s")||this.keys.has("arrowdown"))&&(r+=1),(this.keys.has("a")||this.keys.has("arrowleft"))&&(s-=1),(this.keys.has("d")||this.keys.has("arrowright"))&&(s+=1),t.edgeScroll&&this.mouseIn&&!this.drag&&(this.mouse.x>.96&&(s+=1),this.mouse.x<-.96&&(s-=1),this.mouse.y>.94&&(r-=1),this.mouse.y<-.94&&(r+=1)),s||r){let l=Math.cos(this.yaw),a=Math.sin(this.yaw);this.goal.x+=(s*l+r*a)*n,this.goal.z+=(-s*a+r*l)*n,this._clamp()}this.hold.yaw&&(this.goalYaw+=this.hold.yaw*e*1.2),this.hold.tilt&&(this.goalTilt=Je.clamp(this.goalTilt+this.hold.tilt*e*.8,-.6,.6)),this.hold.zoom&&(this.goalDist=Je.clamp(this.goalDist*(1-this.hold.zoom*e*1.5),t.minDistKm,t.maxDistKm)),this.keys.has("q")&&(this.goalYaw+=e*1.2),this.keys.has("e")&&(this.goalYaw-=e*1.2),this.keys.has("r")&&(this.goalTilt=Math.min(.6,this.goalTilt+e*.8)),this.keys.has("f")&&(this.goalTilt=Math.max(-.6,this.goalTilt-e*.8)),(this.keys.has("=")||this.keys.has("+"))&&(this.goalDist=Math.max(t.minDistKm,this.goalDist*(1-e*1.5))),this.keys.has("-")&&(this.goalDist=Math.min(t.maxDistKm,this.goalDist*(1+e*1.5)));let o=1-Math.pow(t.smoothing,e*10);this.drag&&this.drag.button===0||this.target.lerp(this.goal,o),this.dist+=(this.goalDist-this.dist)*o,this.yaw+=(this.goalYaw-this.yaw)*o,this.tiltOffset+=(this.goalTilt-this.tiltOffset)*o,this._place()}_place(){let e=this.getS().camera,t=this.tiltFor(this.dist),n=this.cam,s=Math.sin(t)*this.dist,r=Math.cos(t)*this.dist;n.position.set(this.target.x+Math.sin(this.yaw)*r,this.target.y+s,this.target.z+Math.cos(this.yaw)*r),n.lookAt(this.target),n.fov=e.fovDeg,n.near=Math.max(.5,this.dist*.02),n.far=this.dist*6+4e3,n.updateProjectionMatrix()}};var wb=["January","February","March","April","May","June","July","August","September","October","November","December"];function _p(i){let e=((Math.floor(i)-1)%12+12)%12;return["Summer","Summer","Autumn","Autumn","Autumn","Winter","Winter","Winter","Spring","Spring","Spring","Summer"][e]}function bp(i){return wb[((Math.floor(i)-1)%12+12)%12]}function Sb(i,e,t=-27){let n=(i-1)*30.44+15,s=Je.degToRad(-23.44*Math.cos(2*Math.PI*(n+10)/365)),r=Je.degToRad(t),o=Je.degToRad((e-12)*15),l=-Math.cos(s)*Math.sin(o),a=Math.sin(s)*Math.cos(r)-Math.cos(s)*Math.sin(r)*Math.cos(o),c=Math.sin(s)*Math.sin(r)+Math.cos(s)*Math.cos(r)*Math.cos(o);return new O(l,c,-a).normalize()}var Jl=class{constructor(e,t){this.scene=e,this.renderer=t,this.sun=new tr(16777215,3),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.6,e.add(this.sun,this.sun.target),this.hemi=new ha(12572927,9071178,1),e.add(this.hemi),this.fill=new tr(10467032,0),e.add(this.fill,this.fill.target),e.fog=new Xr(10275048,5e3,12e3),e.background=new xe(928338),this.night=0}update(e,t,n,s){let r=e.lighting,o=Sb(r.month,r.timeOfDay),l=o.y,a=Vt(-.08,.18,l);this.night=(1-Vt(-.12,.08,l))*r.nightDarkness/.75;let c=1-Vt(0,.5,l),h=new xe(1,1,1).lerp(new xe(1,.62,.35),c*r.sunWarmth+.1*r.sunWarmth),u=new xe(.45,.55,.85),d=o.clone(),f=r.sunIntensity*a,p=h;a<.05&&(d=new O(-.3,.8,.4).normalize(),f=.9*(1-r.nightDarkness*.6),p=u),this.sun.color.copy(p),this.sun.intensity=f;let y=Math.max(s*2,1500);this.sun.position.copy(n).addScaledVector(d,y),this.sun.target.position.copy(n);let g=this.sun.shadow.camera,m=Math.min(s*1.1,1400);g.left=-m,g.right=m,g.top=m,g.bottom=-m,g.near=1,g.far=y*2.5,g.updateProjectionMatrix();let v=1-a,b=new xe(e.palette.hemiSky||"#cfe6ff"),_=new xe(1714256),T=r.ambient*(.5+.5*a)*(1-.5*v*r.nightDarkness);this.hemi.color.copy(b).lerp(_,v),this.hemi.groundColor.set(e.palette.hemiGround||"#8a6a4a").lerp(new xe(1052696),v),this.hemi.intensity=T;let P=new xe(e.palette.oceanDeep).lerp(new xe(12572911),.55).lerp(new xe(e.palette.fog||"#bfd8ef"),r.fogTint||0).lerp(new xe(462110),v*.9);c>.4&&a>.1&&P.lerp(new xe(14721136),(c-.4)*.35*r.sunWarmth),this.scene.fog.color.copy(P);let I=r.fogDensity;this.scene.fog.near=s*(2.2-I*1.2),this.scene.fog.far=s*(5.5-I*2.5)+800,this.scene.background.copy(P),this.renderer.toneMappingExposure=r.exposure,this.fill.intensity=(r.fill||0)*a,this.fill.position.copy(n).add(new O(-d.x,.6,-d.z).multiplyScalar(y)),this.fill.target.position.copy(n);let S=t.uniforms;return S.uSunDir.value.copy(d),S.uSunCol.value.copy(p).multiplyScalar(f/3),S.uAmb.value.copy(this.hemi.color).multiplyScalar(T*.55),S.uFogCol.value.copy(P),S.uFogNear.value=this.scene.fog.near,S.uFogFar.value=this.scene.fog.far,this.renderer.shadowMap.enabled=r.shadows,this.sun.castShadow=r.shadows&&a>.05,{day:a,night:this.night,dir:o}}};var Mp={"biomes.desertMaxRain":[0,.6,.005],"biomes.scrubMaxRain":[0,.8,.005],"biomes.bushMinRain":[.2,1,.005],"biomes.tropicLatitude":[-26,-12,.1],"biomes.alpineStartM":[400,2e3,10],"biomes.coastWidthKm":[0,60,1],"biomes.softness":[.005,.2,.005],"biomes.zoneNoise":[0,.25,.005],"biomes.colourVariation":[0,.3,.005],"biomes.patchwork":[0,1,.01],"biomes.patchSizeKm":[1,40,.5],"biomes.duneStreaks":[0,2,.05],"terrain.elevationExaggeration":[1,80,.5],"terrain.landLift":[0,2,.05],"terrain.seabedScale":[0,3,.05],"terrain.regionSpacingKm":[120,800,10],"terrain.grooveKm":[0,30,.5],"terrain.grooveDepth":[0,3,.05],"terrain.grooveDark":[0,1,.01],"biomes.landSat":[0,1.5,.01],"biomes.landDim":[.5,1.3,.01],"biomes.grain":[0,.4,.005],"borders.roadWidth":[0,5,.05],"rocks.peaks":[0,600,1],"rocks.peakMinM":[200,1800,10],"rocks.peakSpacingKm":[5,150,1],"rocks.peakScale":[.2,4,.05],"cities.hamlets":[0,8e3,50],"ocean.caustics":[0,2,.01],"ocean.glitter":[0,2,.01],"lighting.fogTint":[0,1,.01],"lighting.fill":[0,2,.01],"terrain.roughness":[0,1,.01],"terrain.stateWash":[0,.6,.01],"terrain.borderTint":[0,1,.01],"terrain.borderBandKm":[0,200,1],"borders.width":[0,15,.1],"borders.opacity":[0,1,.01],"borders.riverWidth":[0,8,.1],"borders.riverMaxRank":[0,13,1],"trees.density":[0,3,.05],"trees.maxCount":[0,25e4,1e3],"trees.scale":[.2,4,.05],"trees.fadeStartKm":[50,3e3,10],"trees.fadeEndKm":[100,4e3,10],"trees.clumping":[0,1,.01],"rocks.density":[0,4,.05],"rocks.scale":[.2,4,.05],"cities.scale":[.3,3,.05],"cities.metroTowers":[0,300,1],"cities.brisbaneTowers":[0,300,1],"cities.capitalTowers":[0,150,1],"cities.suburbs":[0,2e3,10],"cities.towerHeightKm":[.5,20,.1],"cities.townHouses":[0,60,1],"cities.windowGlow":[0,3,.05],"cities.fadeStartKm":[50,4e3,10],"cities.fadeEndKm":[100,5e3,10],"landmarks.uluruScale":[1,10,.1],"markers.scale":[.2,3,.05],"markers.pulse":[0,3,.05],"ocean.waveStrength":[0,2,.01],"ocean.waveSpeed":[0,4,.05],"ocean.foamWidthKm":[0,40,.5],"ocean.shine":[0,2,.01],"ocean.depthFalloffM":[100,6e3,50],"ocean.reefs":[0,1,.01],"lighting.timeOfDay":[0,24,.05],"lighting.month":[1,12.99,.01],"lighting.hoursPerSecond":[0,6,.05],"lighting.monthsPerMinute":[0,12,.1],"lighting.sunIntensity":[0,8,.05],"lighting.ambient":[0,4,.05],"lighting.sunWarmth":[0,1,.01],"lighting.exposure":[.2,3,.01],"lighting.fogDensity":[0,1,.01],"lighting.nightDarkness":[0,1,.01],"camera.minDistKm":[10,500,1],"camera.maxDistKm":[1e3,9e3,10],"camera.tiltNearDeg":[15,89,.5],"camera.tiltFarDeg":[15,89,.5],"camera.fovDeg":[15,80,.5],"camera.panSpeed":[.1,4,.05],"camera.zoomSpeed":[.1,4,.05],"camera.smoothing":[.01,.8,.01],"labels.stateFadeKm":[100,5e3,10],"labels.cityFadeKm":[100,5e3,10],"rocks.ridgePeaks":[0,3e3,10],"rocks.ridgeMinM":[0,1500,10],"rocks.ridgeProminenceM":[20,800,5],"rocks.ridgeSpacingKm":[4,80,1],"rocks.ridgeScale":[.2,3,.05],"rocks.rangeIconScale":[.2,3,.05],"cities.heroSkyline.size":[.2,3,.05],"cities.heroSkyline.growth":[0,2,.05],"landmarks.heroScale":[0,3,.05],"landmarks.heroGrowth":[0,2,.05],"landmarks.farFadeKm":[500,8e3,50],"rural.paddocks":[0,6e3,25],"rural.stationCount":[0,800,5],"rural.stationSpacingKm":[10,200,1],"rural.scale":[.3,3,.05],"rural.animalScale":[.3,4,.05],"rural.fadeStartKm":[50,2e3,10],"rural.fadeEndKm":[100,3e3,10],"quality.maxPixelRatio":[.5,3,.05],"quality.shadowMapSize":[512,4096,512],"transport.highwayWidth":[0,4,.05],"transport.highwayOpacity":[0,1,.01],"transport.railWidth":[0,4,.05],"transport.railOpacity":[0,1,.01],"transport.highwayMinZoom":[.05,1,.01],"transport.railMinZoom":[.05,1,.01],"transport.detailStartKm":[20,1500,10],"transport.detailEndKm":[40,2500,10],"transport.trains":[0,150,1],"transport.trainSpeed":[0,5,.05],"transport.trainScale":[.2,4,.05],"transport.trainLength":[.2,2,.05],"transport.cars":[0,1500,10],"transport.carSpeed":[0,5,.05],"transport.carScale":[.2,4,.05],"transport.zoomRefKm":[20,1e3,5],"transport.zoomScale":[0,1.2,.01],"transport.speedZoom":[0,1.5,.01],"transport.fadeStartKm":[100,8e3,50],"transport.fadeEndKm":[200,9e3,50],"transport.headlights":[0,3,.05],"transport.minorFade":[0,1,.01],"transport.cityTraffic":[0,.9,.01],"transport.suburbanTrains":[0,60,1]};var Ta=1.4,Eb=2.1,mn=(i,e,t,n=0,s=0,r=0)=>new sn(i,e,t).translate(n,s+e/2,r),Tb=(i,e,t,n,s=0,r=0,o=0)=>new Ct(i,e,t,n).translate(s,r+t/2,o);function jl(i,e,t,n,s,r){let o=n?r()<.5?"#6a4630":r()<.5?"#2e2824":"#8a5a3a":"#ece6d6",l=n?o:"#3a342e",a=(n?.34:.24)*s,c=(n?.16:.13)*s,h=(n?.15:.14)*s,u=Math.cos(t),d=Math.sin(t);return[_e(mn(a,c,h,0,c*.55).rotateY(t).translate(i,0,e),o),_e(mn(a*.32,c*.7,h*.7,0,c*1).rotateY(t).translate(i+u*a*.6,0,e-d*a*.6),l)]}function Ab(i){let e=Gt(3),t=[],n=3,s=2.2,r=.05,o=.14,l="#e8dcc0",a="#7a5a3a";for(let c of[-s/2,s/2])t.push(_e(mn(2*n,r,r,0,o,c),l));for(let c of[-n,0,n])t.push(_e(mn(r,r,s,c,o,0),l));for(let c of[-n,0,n])for(let h of[-s/2,s/2])t.push(_e(mn(.07,o+.06,.07,c,-.04,h),a));for(let c=0;c<4;c++)t.push(...jl(-n/2+(e()-.5)*n*.75,(e()-.5)*s*.75,e()*6.28,!1,i,e));t.push(_e(mn(.35,.06,.1,-n*.2,0,-s*.3),"#8a8f96"));for(let c=0;c<3;c++)t.push(...jl(n/2+(e()-.5)*n*.75,(e()-.5)*s*.75,e()*6.28,!0,i,e));for(let c=0;c<2;c++)t.push(_e(new Ct(.11,.11,.14,7).rotateZ(Math.PI/2).rotateY(e()*3).translate(n*.7+c*.28,.1,s*.3),"#d9b860"));return Dt(t)}function Rb(i){let e=Gt(77),t=[];t.push(_e(mn(.9,.32,.65,0,-.04),"#ece2c8")),t.push(_e(new Bt(.72,.32,4).rotateY(Math.PI/4).scale(1.05,1,.8).translate(0,.44,0),"#4f6a52")),t.push(_e(mn(1.15,.03,.9,0,.26),"#6f8a6e")),t.push(_e(mn(1,.35,.6,1.5,-.04,.5),"#b5785a")),t.push(_e(new Ct(.36,.36,1.02,3).rotateZ(Math.PI/2).scale(1,.45,.95).translate(1.5,.39,.5),"#c9ccce")),t.push(_e(new Ct(.03,.12,1.3,4).translate(-1.2,.6,-.9),"#8a8f96")),t.push(_e(new Ct(.28,.28,.03,12).rotateX(Math.PI/2).translate(-1.2,1.3,-.86),"#d9d2c4")),t.push(_e(mn(.32,.12,.02,-1.38,1.24,-.94),"#a03a2a")),t.push(_e(mn(.32,.25,.32,-.55,-.04,1),"#7a5a3a")),t.push(_e(Tb(.22,.22,.3,10,-.55,.21,1),"#c9ccce")),t.push(_e(mn(.45,.06,.12,-1,-.02,-.5),"#8a8f96"));let n=.65,s=2,r=-1.3;for(let o=0;o<8;o++){let l=o/8*Math.PI*2,a=2*n*Math.sin(Math.PI/8);t.push(_e(mn(a,.045,.04,0,.12).rotateY(-l-Math.PI/2-Math.PI/8).translate(s+Math.cos(l+Math.PI/8)*n*.92,0,r+Math.sin(l+Math.PI/8)*n*.92),"#9a7a56")),t.push(_e(mn(.06,.22,.06,s+Math.cos(l)*n,-.04,r+Math.sin(l)*n),"#6a5238"))}for(let o=0;o<3;o++)t.push(...jl(s+(e()-.5)*.6,r+(e()-.5)*.6,e()*6.28,!0,i,e));for(let o=0;o<8;o++){let l=e()*6.28,a=2.4+e()*1.8;t.push(...jl(Math.cos(l)*a,Math.sin(l)*a,e()*6.28,!0,i,e))}return Dt(t)}function Cb(i,e,t,n,s,r,o,l=!0){let a=new Map;for(let f of s){let p=Math.floor(f.x/o)+","+Math.floor(f.z/o);a.has(p)||a.set(p,[]),a.get(p).push(f)}let c=new _t,h=new O,u=new O,d=[];for(let[,f]of a){let p=new pi(e,t,f.length),y=0,g=0;f.forEach((m,v)=>{h.set(m.s,m.s,m.s),u.set(m.x,m.y,m.z),c.compose(u,m.q,h),p.setMatrixAt(v,c),p.setColorAt(v,m.color),y+=m.x,g+=m.z}),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.computeBoundingSphere(),p.castShadow=l,p.receiveShadow=!0,p.customDepthMaterial=n,p.userData.center=new O(y/f.length,0,g/f.length),p.userData.radius=p.boundingSphere.radius,i.add(p),d.push(p)}return{meshes:d,update(f){for(let p of d)p.visible=p.userData.center.distanceTo(f)-p.userData.radius<r.value.y},dispose(){for(let f of d)i.remove(f),f.dispose()}}}var Ql=class{constructor(e,t){this.scene=e,this.T=t,this.group=new Ut,e.add(this.group),this.fade={value:new be(260,520)},this.mat=Oi(new Lt({vertexColors:!0,roughness:.9,flatShading:!0}),this.fade),this.depth=zi(this.fade),this.sets=[],this.geos=[],this.counts={paddocks:0,stations:0},this.tris=0}_frame(e,t,n,s){let r=this.T,o=1.5,l=(r.heightAt(e+o,t)-r.heightAt(e-o,t))/(2*o),a=(r.heightAt(e,t+o)-r.heightAt(e,t-o))/(2*o);if(Math.hypot(l,a)>s)return null;let c=new O(-l,1,-a).normalize();return new hn().setFromUnitVectors(new O(0,1,0),c).multiply(new hn().setFromAxisAngle(new O(0,1,0),n))}rebuild(e){for(let u of this.sets)u.dispose();this.sets=[];for(let u of this.geos)u.dispose();this.geos=[];let t=e.rural;if(this.counts={paddocks:0,stations:0},this.tris=0,!t)return;this.fade.value.set(t.fadeStartKm,t.fadeEndKm);let n=this.T,s=n.G,r=n.weights,o=n.N,l=Gt(4242),a=t.animalScale,c=u=>u>=0&&s.mask[u]>215&&!n.lakeType[u]&&r[u*8+et.urban]<.15,h=(u,d,f)=>{d.length&&(this.geos.push(u),this.tris+=u.attributes.position.count/3*d.length,this.sets.push(Cb(this.group,u,this.mat,this.depth,d,this.fade,450,f)))};if(t.pastures&&t.paddocks>0){let u=[],d=new Set;for(let f=0;f<t.paddocks*60&&u.length<t.paddocks;f++){let p=Math.floor(l()*o);if(!c(p))continue;let y=p*8,g=Math.min(1,Math.max(0,(-21-n.lat[p])/5)),m=(r[y+et.farm]*1+r[y+et.bush]*.12+r[y+et.coast]*.08)*(.15+.85*g);if(l()>m*m)continue;let v=1+Math.floor(l()*2),b=l()*.6-.3;for(let _=0;_<v;_++){let T=n.X[p]+(l()-.5)*5+_*2.6*Ta*Math.sin(b),A=n.Z[p]+(l()-.5)*5+_*2.6*Ta*Math.cos(b),P=Math.floor(T/(6.5*Ta))+","+Math.floor(A/(2.6*Ta));if(d.has(P)||!c(n.indexAt(T,A)))continue;let I=Ta*t.scale*(.85+l()*.3),S=this._frame(T,A,b+(l()<.5?Math.PI:0),.12);S&&(d.add(P),u.push({x:T,y:n.heightAt(T,A)-.02,z:A,s:I,q:S,color:new xe().setScalar(.9+l()*.15)}))}}this.paddockXZ=u.map(f=>[f.x,f.z]),h(Ab(a),u,!1),this.counts.paddocks=u.length*2}if(t.stations&&t.stationCount>0){let u=[],d=t.stationSpacingKm;for(let f=0;f<t.stationCount*400&&u.length<t.stationCount;f++){let p=Math.floor(l()*o);if(!c(p))continue;let y=p*8,g=s.rain[p]/255,m=r[y+et.scrub]*1+r[y+et.desert]*.3*(g>.12?1:.2)+r[y+et.tropical]*.45*(1-g);if(l()>m)continue;let v=n.X[p]+(l()-.5)*4,b=n.Z[p]+(l()-.5)*4;if(u.some(T=>Math.hypot(T.x-v,T.z-b)<d))continue;let _=this._frame(v,b,l()*6.28,.1);_&&u.push({x:v,y:n.heightAt(v,b)-.02,z:b,s:Eb*t.scale*(.9+l()*.2),q:_,color:new xe().setScalar(.92+l()*.12)})}h(Rb(a),u,!0),this.stationXZ=u.map(f=>[f.x,f.z]),this.counts.stations=u.length}}update(e){for(let t of this.sets)t.update(e)}};var Ib=1,Pb=3,Db=2,wp=2,BE=Math.PI*2;function Aa(i,e,t){let{nx:n,ny:s}=i.G,r=(e-i.x0)/i.dx,o=(t-i.z0)/i.dz,l=Math.floor(r),a=Math.floor(o);if(l<0||a<0||l>=n-1||a>=s-1)return-1;let c=r-l,h=o-a,u=a*n+l,d=i.Y,f=d[u],p=d[u+1],y=d[u+n],g=d[u+n+1];return l+a&1?c+h<=1?f+(p-f)*c+(y-f)*h:g+(y-g)*(1-c)+(p-g)*(1-h):h>=c?f+(g-y)*c+(y-f)*h:f+(p-f)*c+(g-p)*h}function Ep(i,e,t){return Math.max(Aa(i,e,t),Aa(i,e+.6,t),Aa(i,e-.6,t),Aa(i,e,t+.6),Aa(i,e,t-.6))}var tc=class{constructor(e,t,n,s){this.T=t,this.kind=n,this.lines=[],this.lift=n==="rail"?.16:.14,this.width={value:1},this.u={uWidth:this.width,uNight:Bi,uDetail:{value:0},uMinor:{value:0},uC2:{value:new xe},uC3:{value:new xe},uC4:{value:new xe},uRep:{value:n==="rail"?.14:.55}},this.mat=new Bn({color:16777215,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6}),this.mat.onBeforeCompile=r=>{Object.assign(r.uniforms,this.u),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; attribute vec3 aW; uniform float uWidth; varying float vSide; varying float vS; varying float vMinor;`).replace("#include <begin_vertex>","vec3 transformed = position + vec3(aN.x, 0.0, aN.y) * aN.z * aW.y * uWidth; vSide = aN.z; vS = aW.x; vMinor = aW.z;");let o=n==="rail";r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight; uniform float uDetail; uniform float uRep; uniform float uMinor; varying float vMinor; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uC4; varying float vSide; varying float vS;`).replace("#include <color_fragment>",o?`#include <color_fragment>
          {
            float e = abs(vSide);
            vec3 col = mix(diffuseColor.rgb, uC2, uDetail * 0.85);                 // dark line far, ballast near
            float sl = step(0.5, fract(vS / uRep)) * (1.0 - smoothstep(0.78, 0.86, e));
            col = mix(col, uC3, sl * uDetail);                                     // sleepers
            float rl = 1.0 - smoothstep(0.05, 0.11, abs(e - 0.42));
            col = mix(col, uC4, rl * uDetail);                                     // two steel rails
            diffuseColor.rgb = col * (1.0 - 0.8 * uNight);
            diffuseColor.a *= (1.0 - smoothstep(0.86, 1.0, e) * 0.7) * (1.0 - vMinor * uMinor);
          }`:`#include <color_fragment>
          {
            float e = abs(vSide);
            vec3 col = diffuseColor.rgb;
            col = mix(col, uC3, smoothstep(0.8, 0.9, e) * uDetail * 0.8);           // pale shoulders
            float dash = step(0.45, fract(vS / uRep));
            col = mix(col, uC2, (1.0 - smoothstep(0.05, 0.1, e)) * dash * uDetail); // centre line
            diffuseColor.rgb = col * (1.0 - 0.82 * uNight);
            diffuseColor.a *= (1.0 - smoothstep(0.9, 1.0, e) * 0.6) * (1.0 - vMinor * uMinor);
          }`)},this.mat.customProgramCacheKey=()=>"oz-transport-ribbon-"+n,this.mesh=new St(new Tt,this.mat),this.mesh.renderOrder=s,this.mesh.frustumCulled=!1,e.add(this.mesh)}rebuild(){let e=[],t=[],n=[],s=[];for(let{line:o,wf:l,minor:a=0}of this.lines){let c=[];for(let f=0;f<o.length-1;f++){let[p,y]=ht(o[f][0],o[f][1]),[g,m]=ht(o[f+1][0],o[f+1][1]),v=Math.max(1,Math.ceil(Math.hypot(g-p,m-y)/Pb));for(let b=0;b<v;b++)c.push([p+(g-p)*b/v,y+(m-y)*b/v])}let h=o[o.length-1];if(c.push(ht(h[0],h[1])),c.length<2)continue;let u=e.length/3,d=0;for(let f=0;f<c.length;f++){f>0&&(d+=Math.hypot(c[f][0]-c[f-1][0],c[f][1]-c[f-1][1]));let p=c[Math.max(0,f-1)],y=c[Math.min(c.length-1,f+1)],g=y[0]-p[0],m=y[1]-p[1],v=Math.hypot(g,m)||1;g/=v,m/=v;let b=Math.max(.05,Ep(this.T,c[f][0],c[f][1]))+this.lift;for(let _ of[-1,1])e.push(c[f][0],b,c[f][1]),t.push(-m,g,_),n.push(d,l,a);if(f>0){let _=u+(f-1)*2;s.push(_,_+1,_+2,_+1,_+3,_+2)}}}let r=new Tt;r.setAttribute("position",new ct(e,3)),r.setAttribute("aN",new ct(t,3)),r.setAttribute("aW",new ct(n,3)),r.setIndex(s),this.mesh.geometry.dispose(),this.mesh.geometry=r,this.tris=s.length/3}};function Rn(i,e,t,n,s,r,o,l={}){let a=new sn(i,e,t).translate(n,s+e/2,r).toNonIndexed();a.deleteAttribute("uv");let c=a.attributes.position.count,h=new xe(o),u=new Float32Array(c*3);for(let d=0;d<c;d++)u.set([h.r,h.g,h.b],d*3);a.setAttribute("color",new it(u,3));for(let d of["aWin","aLoad"]){let f=new Float32Array(c);if(l[d]==="top"){let p=a.attributes.position.array;for(let y=0;y<c;y++)f[y]=p[y*3+1]>s+e*.99?1:0}else f.fill(l[d]||0);a.setAttribute(d,new it(f,1))}return a}var yu="#2a2622",Tp="#3a4650";function Lb(){return wn([Rn(.9,.22,.96,0,0,0,yu),Rn(.92,.6,.72,0,.22,-.12,"#ffffff"),Rn(.96,.78,.26,0,.22,.35,"#ffffff"),Rn(.98,.2,.1,0,.66,.44,Tp),Rn(.7,.08,.5,0,.82,-.15,"#9a9a96")])}function Nb(){return wn([Rn(.8,.2,.9,0,0,0,yu),Rn(.94,.72,.94,0,.2,0,"#ffffff",{aLoad:"top"}),Rn(.96,.16,.86,0,.56,0,"#ffffff",{aWin:1})])}function Fb(){return wn([Rn(1,.5,1,0,.08,0,"#ffffff"),Rn(.86,.36,.55,0,.58,-.05,Tp),Rn(.8,.06,.5,0,.94,-.05,"#ffffff"),Rn(.9,.12,.9,0,0,0,yu)])}var ec={ip:{speed:.3,locos:2,loco:["#a8322d"],cars:16,car:["#c7cbcf"],kind:1},ghan:{speed:.28,locos:2,loco:["#a8322d"],cars:18,car:["#c7cbcf"],kind:1},passenger:{speed:.36,locos:1,loco:["#d8dde0","#2f4f8f"],cars:6,car:["#cfd4d8"],kind:1},freight:{speed:.25,locos:2,loco:["#e2a92b","#2f4f8f","#3a6f4a"],cars:20,car:["#a8452f","#2f5f8f","#c9a13a","#4f6f4f","#8a8f96","#d0c8b8"],kind:0},coal:{speed:.22,locos:3,loco:["#2f4f8f","#e2a92b"],cars:26,car:["#3a3a3a"],kind:3},ore:{speed:.2,locos:3,loco:["#e06a1f","#c0c4c8"],cars:40,car:["#7a3a22"],kind:2},suburban:{speed:.3,locos:1,loco:["#e8e4da","#d8b23a"],cars:4,car:["#d0d4d8","#c9c2b0"],kind:1}},Sp={ip:1.3,ghan:1.3,passenger:1.2,freight:1,coal:1.6,ore:3},kb=["#e8e4da","#b8413a","#3f5f8f","#2b2b2b","#8a8f96","#d8c49a","#4f6f4f","#f0f0ec"],Ub=["#c8302a","#e8e4da","#2f5f9f","#e0a020","#3a3a3a"],Bb=["#d8d4cc","#9aa0a6","#b8b0a0","#c0563a","#e8e4da"],nc=class{constructor(e,t){let n=e.map(([l,a])=>ht(l,a)),s=[0];for(let l=1;l<n.length;l++)s.push(s[l-1]+Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]));this.L=s[s.length-1];let r=Math.max(2,Math.ceil(this.L/Ib)+1);this.n=r,this.h=this.L/(r-1),this.x=new Float32Array(r),this.z=new Float32Array(r),this.y=new Float32Array(r);let o=0;for(let l=0;l<r;l++){let a=l*this.h;for(;o<s.length-2&&s[o+1]<a;)o++;let c=(a-s[o])/(s[o+1]-s[o]||1);this.x[l]=n[o][0]+(n[o+1][0]-n[o][0])*c,this.z[l]=n[o][1]+(n[o+1][1]-n[o][1])*c}this.heights(t,.14)}heights(e,t){for(let n=0;n<this.n;n++)this.y[n]=Math.max(.05,Ep(e,this.x[n],this.z[n]))+t}},ic=class{constructor(e,t,n=window.OZ_TRANSPORT){this.scene=e,this.T=t,this.D=n||{highways:[],secondary:[],rail:[],railRoutes:[],roadRoutes:[]},this.hwy=new tc(e,t,"road",3),this.rail=new tc(e,t,"rail",4),this.hwy.lines=[...this.D.highways.map(o=>({line:o,wf:1})),...this.D.secondary.map(o=>({line:o,wf:.72,minor:1}))];let s=this.D.railMain||[];this.rail.lines=this.D.rail.map((o,l)=>s[l]===0?{line:o,wf:.62,minor:1}:{line:o,wf:1,minor:0}),this.railRoutes=this.D.railRoutes.map(o=>Object.assign(new nc(o.line,t),{name:o.name,kind:o.kind,rail:!0})),this.roadRoutes=this.D.roadRoutes.map(o=>Object.assign(new nc(o.line,t),{name:o.name,outback:!!o.outback,rail:!1})),this.cover=new Set;for(let{line:o}of this.hwy.lines)for(let l=0;l<o.length-1;l++){let[a,c]=ht(o[l][0],o[l][1]),[h,u]=ht(o[l+1][0],o[l+1][1]),d=Math.ceil(Math.hypot(h-a,u-c)/4)+1;for(let f=0;f<=d;f++)this.cover.add(Math.floor((a+(h-a)*f/d)/10)+","+Math.floor((c+(u-c)*f/d)/10))}let r=o=>{let l=new Lt({vertexColors:!0,roughness:.6,metalness:.15});return l.onBeforeCompile=a=>{a.uniforms.uNight=Bi,o&&(a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aWin; attribute float aLoad; attribute float aKind; varying float vWin;`).replace("#include <color_vertex>",`#include <color_vertex>
              vWin = aWin * step(0.5, aKind) * step(aKind, 1.5);
              vColor.rgb = mix(vColor.rgb, vec3(0.16, 0.19, 0.22), vWin);
              float ld = aLoad * step(1.5, aKind);
              vColor.rgb = mix(vColor.rgb, aKind > 2.5 ? vec3(0.07) : vec3(0.42, 0.17, 0.09), ld);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight; varying float vWin;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.62, 0.28) * vWin * uNight * 0.9;`))},l.customProgramCacheKey=()=>"oz-transport-vehicle-"+o,l};this.locoMat=r(!1),this.boxMat=r(!0),this.carMat=r(!1),this.geos={loco:Lb(),box:Nb(),car:Fb()},this.meshes={},this.lightsGeo=new Tt,this.lightU={uNight:Bi,uOn:{value:1},uSize:{value:6}},this.lights=new $r(this.lightsGeo,new rn({uniforms:this.lightU,transparent:!0,depthWrite:!1,blending:fa,vertexShader:`attribute vec3 color; varying vec3 vC; uniform float uSize;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uSize; }`,fragmentShader:`varying vec3 vC; uniform float uNight; uniform float uOn;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = 1.0 - smoothstep(0.0, 1.0, d); a = a * a * 0.6 + (1.0 - smoothstep(0.0, 0.45, d)) * 0.9;
          gl_FragColor = vec4(vC * a * uNight * uOn * 1.6, 1.0); }`})),this.lights.frustumCulled=!1,this.lights.renderOrder=6,e.add(this.lights),this.key="",this.ms=0,this.stats={}}filterTracks(e,t=!0){return t?e.filter(n=>{let s=0;for(let[r,o]of n){let[l,a]=ht(r,o);this.cover.has(Math.floor(l/10)+","+Math.floor(a/10))&&s++}return s/n.length<.6}):e}rebuildHeights(){this.hwy.rebuild(),this.rail.rebuild();for(let e of this.railRoutes)e.heights(this.T,this.rail.lift);for(let e of this.roadRoutes)e.heights(this.T,this.hwy.lift)}_buildVehicles(e){let t=Gt(4242),n=x=>x[Math.floor(t()*x.length)%x.length],s=[],r={loco:[],box:[],car:[]},o=(x,E,R,L,U,B,G=0)=>{let V=x.len+R/2;x.len+=R+(E==="car"?0:.06);let H=r[E];x.units.push({mesh:E,i:H.length,off:V,len:R,w:L,h:U}),H.push({col:new xe(B),kind:G})},l=(this.T.G.places||[]).filter(x=>x.tier==="metropolis"||x.tier==="capital").map(x=>ht(x.lon,x.lat)),a=(x,E)=>l.some(([R,L])=>Math.hypot(R-x,L-E)<30),c=(x,E)=>{let R=[];return a(x.x[0],x.z[0])&&R.push([0,Math.min(x.L,E)]),a(x.x[x.n-1],x.z[x.n-1])&&R.push([Math.max(0,x.L-E),Math.min(x.L,E)]),R},h=(x,E,R,L,U,B)=>{let G={route:x,a:R,L,S:U*2*L,speed:E.speed*(.9+t()*.2),units:[],len:0,rail:!0,light:[1,.9,.7]},V=n(E.loco),H=Math.max(1,Math.round(B*(.75+t()*.5)*e.trainLength));for(let te=0;te<E.locos;te++)o(G,"loco",.95,.32,.42,V);for(let te=0;te<H;te++)o(G,"box",E.kind===1?.95:.62,.3,E.kind===0?.36:.34,n(E.car),E.kind);s.push(G)},u=(x,E,R,L,U)=>{let B={route:x,a:E,L:R,S:L*2*R,units:[],len:0,rail:!1,light:[1,.95,.8]},G=t(),V=U?G<.42:!1,H=U?G<.62:G<.3,te=!U&&G<.08;if(H||V){B.speed=.24*(.92+t()*.12),o(B,"loco",.3,.2,.26,n(Ub));let oe=V?3:te?2:1,fe=n(Bb);for(let Ie=0;Ie<oe;Ie++)o(B,"box",.56,.2,.24,fe)}else B.speed=.32*(.88+t()*.24),o(B,"car",.34,.17,.13,n(kb));s.push(B)},d=this.railRoutes,f=d.reduce((x,E)=>x+E.L*Sp[E.kind],0),p=Math.round(e.trains),y=d.map(x=>(p>=d.length?1:0)+x.L*Sp[x.kind]/f*Math.max(0,p-(p>=d.length?d.length:0))),g=y.map(Math.floor),m=p-g.reduce((x,E)=>x+E,0);y.map((x,E)=>[x-Math.floor(x),E]).sort((x,E)=>E[0]-x[0]).slice(0,m).forEach(([,x])=>g[x]++),d.forEach((x,E)=>{let R=ec[x.kind]||ec.freight;for(let L=0;L<g[E];L++)h(x,R,0,x.L,(L+t()*.6)/g[E],R.cars)});let v=d.flatMap(x=>x.kind==="passenger"||x.kind==="ip"||x.kind==="freight"?c(x,70).map(E=>[x,E]):[]);for(let x=0;x<Math.round(e.suburbanTrains||0)&&v.length;x++){let[E,[R,L]]=v[x%v.length];h(E,ec.suburban,R,L,t(),ec.suburban.cars)}let b=this.roadRoutes,_=b.reduce((x,E)=>x+E.L,0),T=Math.round(e.cars*(e.cityTraffic||0)),A=Math.round(e.cars)-T,P=0;b.forEach(x=>{let E=Math.round((P+x.L)/_*A)-Math.round(P/_*A);P+=x.L;for(let R=0;R<E;R++)u(x,0,x.L,(R+t()*.8)/E,x.outback)});let I=b.flatMap(x=>c(x,110).map(E=>[x,E]));for(let x=0;x<T&&I.length;x++){let[E,[R,L]]=I[x%I.length];u(E,R,L,t(),!1)}for(let x of Object.keys(r)){let E=this.meshes[x];E&&(this.scene.remove(E),E.dispose());let R=Math.max(1,r[x].length),L=new pi(this.geos[x],x==="loco"?this.locoMat:x==="box"?this.boxMat:this.carMat,R);L.instanceMatrix.setUsage(Fl),L.frustumCulled=!1,L.castShadow=!1,L.receiveShadow=!1;let U=new Float32Array(R);r[x].forEach((B,G)=>{L.setColorAt(G,B.col),U[G]=B.kind}),x==="box"&&this.geos.box.setAttribute("aKind",new Ri(U,1)),L.count=r[x].length,L.renderOrder=5,L.instanceColor&&(L.instanceColor.needsUpdate=!0),this.scene.add(L),this.meshes[x]=L}this.V=s;let S=s.length*2;this.lightPos=new Float32Array(S*3),this.lightCol=new Float32Array(S*3),this.lightsGeo.dispose(),this.lightsGeo=new Tt,this.lightsGeo.setAttribute("position",new it(this.lightPos,3).setUsage(Fl)),this.lightsGeo.setAttribute("color",new it(this.lightCol,3)),this.lights.geometry=this.lightsGeo,this.stats={trains:s.filter(x=>x.rail).length,roadVehicles:s.filter(x=>!x.rail).length,units:r.loco.length+r.box.length+r.car.length}}apply(e){let t=e.transport||{};this.P=t,this.hwy.mat.color.set(t.highwayColour),this.hwy.mat.opacity=t.highways?t.highwayOpacity:0,this.hwy.mesh.visible=!!t.highways,this.hwy.u.uC2.value.set(t.highwayLine),this.hwy.u.uC3.value.set(t.highwayShoulder),this.rail.mat.color.set(t.railColour),this.rail.mat.opacity=t.rail?t.railOpacity:0,this.rail.mesh.visible=!!t.rail,this.rail.u.uC2.value.set(t.ballastColour),this.rail.u.uC3.value.set(t.sleeperColour),this.rail.u.uC4.value.set("#b9b6ae");let n=[t.trains,t.cars,t.trainLength,t.suburbanTrains,t.cityTraffic].join("|");n!==this.key&&(this.key=n,this._buildVehicles(t))}_time(e){this._acc=(this._acc||0)+performance.now()-e,this._n=(this._n||0)+1,this._n>=60&&(this.ms=this._acc/this._n,this._acc=0,this._n=0)}update(e,t){let n=performance.now(),s=this.P;if(!s)return;let r=s.highwayWidth*Je.clamp(t/900,s.highwayMinZoom,3);this.hwy.width.value=r,this.rail.width.value=s.railWidth*Je.clamp(t/900,s.railMinZoom,2.4);let o=1-Je.smoothstep(t,s.detailStartKm,s.detailEndKm);this.hwy.u.uDetail.value=o,this.rail.u.uDetail.value=o;let l=Je.smoothstep(t,350,1400)*s.minorFade;this.hwy.u.uMinor.value=l*.6,this.rail.u.uMinor.value=l;let a=Je.clamp(t/s.zoomRefKm,1,60),c=wp*Math.pow(a,s.zoomScale),h=wp*Math.pow(a,s.zoomScale*.75),u=1-Je.smoothstep(t,s.fadeStartKm,s.fadeEndKm),d=u>.001&&(s.trainsOn||s.carsOn);for(let A in this.meshes)this.meshes[A].visible=d;if(this.lights.visible=d&&Bi.value>.02&&s.headlights>0,!d){this._time(n);return}this.lightU.uOn.value=s.headlights*u,this.lightU.uSize.value=Je.clamp(11*Math.pow(a,.12),6,16)*(window.devicePixelRatio>1?1.5:1);let f=Db*Math.pow(a,s.speedZoom)*e,p={loco:this.meshes.loco.instanceMatrix.array,box:this.meshes.box.instanceMatrix.array,car:this.meshes.car.instanceMatrix.array},y=this.lightPos,g=this.lightCol,m=0,v=r*.48,b=gs.value.x,_=gs.value.z,T=Math.max(300,t*2.8);for(let A=0;A<this.V.length;A++){let P=this.V[A],I=P.route,S=P.L,x=2*S,E=P.a,R=P.rail?s.trainsOn:s.carsOn,L=(P.rail?s.trainScale:s.carScale)*(R?u:0),U=L*h,B=L*c;P.S=(P.S+P.speed*(P.rail?s.trainSpeed:s.carSpeed)*f)%x;let G=4+2*U;{let V=P.S,H=E+(V<S?V:x-V),te=Math.min(I.n-1,H/I.h|0);if(Math.hypot(I.x[te]-b,I.z[te]-_)>T+P.len*U){if(!P.hidden){for(let fe of P.units)p[fe.mesh].fill(0,fe.i*16,fe.i*16+16);P.hidden=!0}continue}P.hidden=!1}for(let V=0;V<P.units.length;V++){let H=P.units[V],te=P.S-H.off*U;te=(te%x+x)%x;let oe=te<S,fe=oe?te:x-te,Ie=E+fe,ze=Math.max(.5,H.len*U*.5),ye=Math.min(I.n-1,Math.max(0,(Ie-ze)/I.h)),de=Math.min(I.n-1,Math.max(0,(Ie+ze)/I.h)),Y=Math.min(I.n-1,Ie/I.h),ne=ye|0,me=Math.min(I.n-1,ne+1),De=ye-ne,k=de|0,he=Math.min(I.n-1,k+1),Me=de-k,N=Y|0,J=Math.min(I.n-1,N+1),Q=Y-N,q=I.x[k]+(I.x[he]-I.x[k])*Me-(I.x[ne]+(I.x[me]-I.x[ne])*De),Z=I.y[k]+(I.y[he]-I.y[k])*Me-(I.y[ne]+(I.y[me]-I.y[ne])*De),ae=I.z[k]+(I.z[he]-I.z[k])*Me-(I.z[ne]+(I.z[me]-I.z[ne])*De);oe||(q=-q,Z=-Z,ae=-ae);let ce=Math.hypot(q,ae)||1e-6;Z=Je.clamp(Z/ce,-.5,.5),q/=ce,ae/=ce;let ge=Math.sqrt(1+Z*Z),Ne=q/ge,He=Z/ge,w=ae/ge,M=ae,C=-q,F=He*C,j=w*M-Ne*C,X=-He*M,ve=I.x[N]+(I.x[J]-I.x[N])*Q,re=I.y[N]+(I.y[J]-I.y[N])*Q,Ee=I.z[N]+(I.z[J]-I.z[N])*Q;P.rail||(ve+=M*v,Ee+=C*v);let Pe=Math.min(1,Math.min(fe,S-fe)/G),le=U*(Pe<=0?0:Pe*Pe*(3-2*Pe)),we=U>0?le*B/U:0,$e=H.w*we,Ge=H.h*we,Le=H.len*le,We=p[H.mesh],z=H.i*16;if(We[z]=M*$e,We[z+1]=0,We[z+2]=C*$e,We[z+3]=0,We[z+4]=F*Ge,We[z+5]=j*Ge,We[z+6]=X*Ge,We[z+7]=0,We[z+8]=Ne*Le,We[z+9]=He*Le,We[z+10]=w*Le,We[z+11]=0,We[z+12]=ve,We[z+13]=re,We[z+14]=Ee,We[z+15]=1,V===0){let pe=m*3,Ae=H.len*le*.55;y[pe]=ve+Ne*Ae,y[pe+1]=re+H.h*we*.5,y[pe+2]=Ee+w*Ae;let Fe=le>0?1:0;g[pe]=P.light[0]*Fe,g[pe+1]=P.light[1]*Fe,g[pe+2]=P.light[2]*Fe,m++}if(V===P.units.length-1&&!P.rail){let pe=m*3,Ae=H.len*le*.55;y[pe]=ve-Ne*Ae,y[pe+1]=re+H.h*we*.4,y[pe+2]=Ee-w*Ae;let Fe=le>0?.9:0;g[pe]=Fe,g[pe+1]=.08*Fe,g[pe+2]=.05*Fe,m++}}}for(let A in this.meshes)this.meshes[A].instanceMatrix.needsUpdate=!0;this.lights.visible&&(this.lightsGeo.setDrawRange(0,m),this.lightsGeo.attributes.position.needsUpdate=!0,this.lightsGeo.attributes.color.needsUpdate=!0),this._time(n)}};var sc=i=>JSON.parse(JSON.stringify(i));function rc(i,e){for(let t of Object.keys(e))e[t]&&typeof e[t]=="object"&&!Array.isArray(e[t])?((!i[t]||typeof i[t]!="object")&&(i[t]={}),rc(i[t],e[t])):i[t]=e[t];return i}var Ap={continent:{lon:134,lat:-28.3,dist:6200},east:{lon:149.5,lat:-31,dist:1300},sydney:{lon:151.12,lat:-33.8,dist:120},melbourne:{lon:144.95,lat:-37.85,dist:150},uluru:{lon:131,lat:-25.3,dist:95},pilbara:{lon:117.9,lat:-22.6,dist:420},snowy:{lon:148.45,lat:-36.35,dist:230},reef:{lon:147.5,lat:-18.6,dist:750},tasmania:{lon:146.6,lat:-42.1,dist:650},barossa:{lon:138.9,lat:-34.6,dist:220},topend:{lon:132.6,lat:-13.2,dist:650}};function Ob(){let i=window.OZ_SETTINGS,e=new URLSearchParams(location.search),t=e.get("preset")||i.startPreset||"A",n=sc(i.defaults);i.presets[t]&&rc(n,i.presets[t]),e.has("t")&&(n.lighting.timeOfDay=+e.get("t")),e.has("m")&&(n.lighting.month=+e.get("m"));let s=t,r=hp(window.OZ_DATA),o=document.getElementById("c"),l=new zl({canvas:o,antialias:n.quality.antialias,powerPreference:"high-performance",preserveDrawingBuffer:e.has("shot")});l.setPixelRatio(Math.min(window.devicePixelRatio,n.quality.maxPixelRatio)),l.toneMapping=Zo,l.shadowMap.enabled=!0,l.shadowMap.type=Ho;let a=new Yr,c=new Jt(35,1,1,2e4),h=new Vl(r);a.add(h.mesh);let u=new $l(a,h),d=new Jl(a,l);d.sun.shadow.mapSize.set(n.quality.shadowMapSize,n.quality.shadowMapSize);let f=new ql(a,h),p=new Kl(a,h),y=new Ea(a,h),g=new Ql(a,h);y.props=f;let m=new fr(a,h,r.borders,{stepKm:4,lift:.3,order:3}),v=()=>r.rivers.filter(C=>(C.rank??99)<=n.borders.riverMaxRank).map(C=>C.line),b=new fr(a,h,v(),{stepKm:5,lift:.15,order:2});function _(){let C=r.places||[],F=[],j=new Set,X=C.map(re=>ht(re.lon,re.lat)),ve=(re,Ee)=>{let Pe=h.indexAt(re,Ee);return Pe>=0&&r.mask[Pe]>120};return C.forEach((re,Ee)=>{let Pe=C.map((le,we)=>[we,Math.hypot(X[Ee][0]-X[we][0],X[Ee][1]-X[we][1])]).filter(([le,we])=>le!==Ee&&we<520).sort((le,we)=>le[1]-we[1]).slice(0,2);for(let[le,we]of Pe){let $e=Math.min(Ee,le)+"-"+Math.max(Ee,le);if(j.has($e))continue;j.add($e);let Ge=Math.max(2,Math.ceil(we/25)),Le=[],We=!0;for(let z=0;z<=Ge;z++){let pe=z/Ge,Ae=Math.sin(pe*Math.PI)*(Math.sin(Ee*7.1+le*3.3+pe*9)*.06),Fe=re.lon+(C[le].lon-re.lon)*pe-(C[le].lat-re.lat)*Ae,Se=re.lat+(C[le].lat-re.lat)*pe+(C[le].lon-re.lon)*Ae,[ue,Ve]=ht(Fe,Se);if(!ve(ue,Ve)){We=!1;break}Le.push([Fe,Se])}We&&F.push(Le)}}),F}let T=new ic(a,h),A=()=>T.filterTracks(_(),n.transport?.hideTracksNearHighways!==!1),P=new fr(a,h,A(),{stepKm:4,lift:.12,order:2}),I=n.lighting.month;function S(){if(h.updateHeights(n),m.rebuild(),b.lines=v(),b.rebuild(),P.rebuild(),T.rebuildHeights(),G)for(let C of G.items)C.base.y=Math.max(0,h.heightAt(C.base.x,C.base.z)),C.group.position.y=C.base.y}function x(){h.updateColours(n,n.lighting.month),I=n.lighting.month}function E(){h.updateBiomes(n),x()}function R(){f.rebuild(n,n.lighting.month),g.rebuild(n),y.rebuild(n)}function L(){p.rebuild(n),y.rebuild(n)}function U(){u.apply(n),m.set(n.palette.border,n.borders.opacity,n.borders.width),b.set(n.palette.river,n.borders.rivers?.85:0,n.borders.riverWidth),P.set(n.palette.road||"#e8d9b0",n.borders.roads?.75:0,n.borders.roadWidth||1),T.apply(n),B(),h.material.flatShading=!!n.terrain.flatShading,h.material.roughness=n.terrain.roughness,h.material.needsUpdate=!0,f.treeMat.flatShading=!0,l.setPixelRatio(Math.min(window.devicePixelRatio,n.quality.maxPixelRatio)),f.treeFade.value.set(n.trees.fadeStartKm,n.trees.fadeEndKm),f.rockFade.value.set(n.trees.fadeStartKm*.8,n.trees.fadeEndKm*.8),p.fade.value.set(n.cities.fadeStartKm,n.cities.fadeEndKm),p.glow.value=n.cities.windowGlow}function B(){let C=n.ui||{},F=document.documentElement.style;C.panel&&F.setProperty("--panel",C.panel),C.edge&&F.setProperty("--edge",C.edge),C.accent&&F.setProperty("--accent",C.accent),C.ink&&F.setProperty("--ink",C.ink),F.setProperty("--display",C.displayFont||"Georgia, serif"),F.setProperty("--body",C.bodyFont||'"Segoe UI", system-ui, sans-serif'),document.body.classList.toggle("lbl-pills",C.labelStyle==="pills")}let G=null;S(),E(),R(),L(),U(),G=new Wl(a,h,r.sites);let V=new Zl(c,o,()=>n,h.bounds);for(let C of document.querySelectorAll("#nav button")){let F=C.dataset.k,j=+C.dataset.d,X=null,ve=()=>{clearTimeout(X),X=null,F in V.hold&&(V.hold[F]=0)};C.addEventListener("pointerdown",re=>{if(re.preventDefault(),re.stopPropagation(),F==="home")return H("continent");if(F==="help"){let Ee=document.getElementById("help");Ee.style.display=Ee.style.display==="none"?"":"none";return}V.nudge(F,j),F in V.hold&&(X=setTimeout(()=>V.hold[F]=j,350))}),C.addEventListener("pointerup",ve),C.addEventListener("pointerleave",ve),C.addEventListener("pointercancel",ve)}function H(C,F=!1){let j=Ap[C];if(!j)return;let[X,ve]=ht(j.lon,j.lat);V.flyTo(X,ve,j.dist,0),V.goalTilt=0,F&&V.snap()}H(e.get("view")||"continent",!0);let te=document.getElementById("labels"),oe=new Xl(te,h,r),fe=document.getElementById("site");function Ie(C){G.selected=C.id;let F=ba[C.id]||{},[j,X]=ht(C.lon,C.lat);V.flyTo(j,X,170),V.goalTilt=0,window.dispatchEvent(new CustomEvent("oz:site",{detail:C})),!window.OZ_HUB&&(fe.innerHTML=`<div class="site-h" style="border-color:${F.colour}">${F.icon||""} ${C.name}</div>
      <div class="site-r">${C.anchor_town||""}, ${C.region||""} (${C.state})</div>
      <p>${F.blurb||""}</p>
      <div class="site-s">Site status: ${C.status||"proposed"}</div>
      <button id="enter">Enter sub-game</button> <button id="closeSite">Back to map</button>
      <div id="enterMsg" class="hint"></div>`,fe.style.display="block",fe.querySelector("#enter").onclick=()=>fe.querySelector("#enterMsg").textContent="Placeholder: in Phase 2 this launches the sub-game and passes the shared economy in and out.",fe.querySelector("#closeSite").onclick=()=>{fe.style.display="none",G.selected=null,H("continent"),window.dispatchEvent(new CustomEvent("oz:site",{detail:null}))})}for(let C of G.items)oe.addSite(C,Ie);let ze=new os;V.onClick=C=>{ze.setFromCamera(C,c);let F=ze.intersectObjects(G.pickables,!1)[0];F&&Ie(F.object.userData.site)};let ye=new Yl({title:"Map style settings (H to hide)",width:320}),de={palette:()=>{x(),U(),ne("props",R)},biomes:()=>{ne("biomes",()=>{E(),R()})},terrain:C=>{["elevationExaggeration","landLift","seabedScale","grooveKm","grooveDepth","regions","regionSource","regionSpacingKm","coastCliff"].includes(C)?ne("heights",()=>{S(),R(),L()}):["stateWash","borderTint","borderBandKm","grooveDark"].includes(C)?x():U()},borders:C=>{C==="riverMaxRank"&&(b.lines=v(),b.rebuild()),U()},trees:C=>{C.startsWith("fade")?U():ne("props",R)},rocks:()=>ne("props",R),cities:C=>{C.startsWith("fade")||C==="windowGlow"?U():ne("cities",L)},landmarks:()=>ne("cities",L),rural:C=>{C.startsWith("fade")?g.fade.value.set(n.rural.fadeStartKm,n.rural.fadeEndKm):ne("rural",()=>g.rebuild(n))},ocean:()=>U(),lighting:C=>{C==="month"&&x()},ui:()=>B(),transport:C=>{C==="hideTracksNearHighways"&&(P.lines=A(),P.rebuild()),U()},quality:C=>{C==="shadowMapSize"&&(d.sun.shadow.mapSize.set(n.quality.shadowMapSize,n.quality.shadowMapSize),d.sun.shadow.map?.dispose(),d.sun.shadow.map=null),U()}},Y={};function ne(C,F){clearTimeout(Y[C]),Y[C]=setTimeout(F,180)}let me={preset:s,view:"continent",copy:()=>{navigator.clipboard?.writeText(JSON.stringify(n,null,2)),J("Current settings copied as JSON")},download:()=>N(),reset:()=>Me(s)},De=Object.keys(i.presets);ye.add(me,"preset",Object.fromEntries(De.map(C=>[i.presets[C].label||C,C]))).name("Visual option").onChange(Me),ye.add(me,"view",Object.keys(Ap)).name("Go to").onChange(C=>H(C)),ye.add(me,"reset").name("Reset to option"),ye.add(me,"copy").name("Copy settings (JSON)"),ye.add(me,"download").name("Download settings.js");let k={palette:"Colours",biomes:"Colour zones",terrain:"Terrain & elevation",borders:"Borders & rivers",trees:"Trees",rocks:"Rocks",cities:"Cities",landmarks:"Landmarks",rural:"Pastures & stations",markers:"Sub-game markers",ocean:"Ocean",lighting:"Time, season & light",camera:"Camera",labels:"Labels",quality:"Performance"};k.transport="Roads, rail & traffic";let he=[];for(let C of Object.keys(n)){if(C==="label")continue;let F=ye.addFolder(k[C]||C);C!=="lighting"&&F.close();let j=(X,ve,re,Ee)=>{let Pe=ve[re];if(Pe&&typeof Pe=="object"){let we=X.addFolder(re);we.close();for(let $e of Object.keys(Pe))j(we,Pe,$e,Ee+"."+$e);return}let le;if(Ee==="terrain.regionSource")le=X.add(ve,re,{"ABS SA3 (fine, ~170)":"sa3","ABS SA4 (coarse, 50)":"abs","Generated around towns":"towns"});else if(typeof Pe=="string"&&Pe.startsWith("#"))le=X.addColor(ve,re);else if(typeof Pe=="boolean")le=X.add(ve,re);else if(typeof Pe=="number"){let we=Mp[Ee]||[0,Pe*3||1,(Pe*3||1)/100];le=X.add(ve,re,we[0],we[1],we[2])}else return;le.onChange(()=>de[C]?.(re)),(Ee==="lighting.timeOfDay"||Ee==="lighting.month")&&he.push(le)};for(let X of Object.keys(n[C]))j(F,n[C],X,C+"."+X)}e.get("gui")==="0"&&ye.hide();function Me(C){s=C,me.preset=C;let F=sc(i.defaults);i.presets[C]&&rc(F,i.presets[C]),rc(n,F),d.sun.shadow.mapSize.set(n.quality.shadowMapSize,n.quality.shadowMapSize),S(),E(),R(),L(),U(),ye.controllersRecursive().forEach(j=>j.updateDisplay()),document.getElementById("preset").textContent=i.presets[C]?.label||C,document.querySelectorAll("#presetBtns button").forEach(j=>j.classList.toggle("on",j.dataset.p===C))}function N(){let C=sc(n),F=sc(i);F.presets.Custom=Object.assign({label:"Custom (saved from sliders)"},C),F.startPreset="Custom";let j=`/* OzBot map style settings - saved from the on-screen sliders. See README.md. */
window.OZ_SETTINGS = `+JSON.stringify(F,null,2)+`;
`,X=document.createElement("a");X.href=URL.createObjectURL(new Blob([j],{type:"text/javascript"})),X.download="settings.js",X.click(),J("settings.js downloaded. Replace the one in the map folder to keep this look.")}function J(C){let F=document.getElementById("toast");F.textContent=C,F.style.opacity=1,clearTimeout(J._t),J._t=setTimeout(()=>F.style.opacity=0,3e3)}let Q=document.getElementById("presetBtns");for(let C of De){let F=document.createElement("button");F.textContent=i.presets[C].label||C,F.dataset.p=C,F.onclick=()=>Me(C),Q.appendChild(F)}document.querySelectorAll("#presetBtns button").forEach(C=>C.classList.toggle("on",C.dataset.p===s)),document.getElementById("preset").textContent=i.presets[s]?.label||s,window.addEventListener("keydown",C=>{C.target instanceof HTMLInputElement||((C.key==="h"||C.key==="H")&&(ye._hidden?ye.show():ye.hide(),document.body.classList.toggle("clean")),(C.key==="t"||C.key==="T")&&(n.lighting.autoTime=!n.lighting.autoTime,ye.controllersRecursive().forEach(F=>F.updateDisplay())),C.key==="Home"&&H("continent"))}),e.get("ui")==="0"&&document.body.classList.add("clean");function q(){let C=window.innerWidth,F=window.innerHeight;l.setSize(C,F,!1),c.aspect=C/F,c.updateProjectionMatrix()}window.addEventListener("resize",q),q();let Z=new da,ae=0,ce=0,ge=0,Ne=0,He=document.getElementById("date"),w=document.getElementById("fps");function M(){let C=Math.min(Z.getDelta(),.1);ae+=C;let F=n.lighting;F.autoTime&&(F.timeOfDay=(F.timeOfDay+F.hoursPerSecond*C)%24,F.month=(F.month-1+F.monthsPerMinute*C/60)%12+1,Math.abs(F.month-I)>.12&&x()),V.update(C),gs.value.copy(c.position);let j=d.update(n,u,V.target,V.dist);if(Bi.value=j.night,u.uniforms.uTime.value=ae,h.uniforms.uCamDist.value=V.dist,h.uniforms.uNight.value=j.night,u.uniforms.uCam.value.copy(c.position),f.update(c.position),p.update(c.position),y.update(V.dist),g.update(c.position),m.width.value=n.borders.width*Je.clamp(V.dist/1300,.12,4),b.width.value=n.borders.riverWidth*Je.clamp(V.dist/900,.12,3),P.width.value=(n.borders.roadWidth||1)*Je.clamp(V.dist/900,.15,2.5),G.update(n,c,V.dist,ae),T.update(C,V.dist),l.render(a,c),oe.update(n,c,V.dist,window.innerWidth,window.innerHeight),ce+=C,ge++,Ne+=C,ce>.5){let X=l.info.render.triangles;w.textContent=`${Math.round(ge/ce)} fps \xB7 ${(X/1e6).toFixed(2)}M tris \xB7 ${l.info.render.calls} draws`,ce=0,ge=0}if(Ne>.25){Ne=0;let X=Math.floor(F.timeOfDay),ve=Math.floor((F.timeOfDay-X)*60);He.textContent=`${bp(F.month)} \xB7 ${_p(F.month)} \xB7 ${String(X).padStart(2,"0")}:${String(ve).padStart(2,"0")}`,F.autoTime&&he.forEach(re=>re.updateDisplay())}requestAnimationFrame(M)}requestAnimationFrame(M),window.oz={S:n,setView:H,applyPreset:Me,camera:V,renderer:l,markers:G,labels:oe,terrain:h,G:r,selectSite:Ie,recolour:()=>x(),stats:()=>({trees:f.counts,buildings:p.count,ornaments:{heroIcons:y.icons.length,heroTris:y.tris,ridgePeaks:f.ridgeCount||0,...g.counts,ruralTris:Math.round(g.tris)},tris:l.info.render.triangles,calls:l.info.render.calls}),lookAt:(C,F,j,X=0,ve=0)=>{let[re,Ee]=ht(C,F);V.flyTo(re,Ee,j,X),V.goalTilt=ve,V.snap()},set:(C,F)=>{let j=C.split("."),X=n;for(;j.length>1;)X=X[j.shift()];X[j[0]]=F,de[C.split(".")[0]]?.(j[0])},ready:!0},window.oz.transport=T,window.oz.transportStats=()=>({...T.stats,updateMs:+T.ms.toFixed(3),hwyTris:T.hwy.tris,railTris:T.rail.tris}),document.getElementById("loading").style.display="none"}try{Ob()}catch(i){console.error(i),document.getElementById("loading").textContent="Error: "+i.message}var xu=[{key:"aud",label:"AUD/USD",dp:4,vol:.0045,title:"Australian dollar in US dollars",get:i=>i.national.aud},{key:"shares",label:"Shares",dp:0,vol:.008,title:"Share index (illustrative; January 2027 = 1000)",get:(i,e)=>e.shares},{key:"bond",label:"10-yr bond",dp:2,unit:"%",vol:.006,abs:!0,title:"10-year government bond yield",get:i=>i.national.bondYield},{key:"ironOre",label:"Iron ore",dp:1,vol:.013,title:"Iron ore price index (100 is the long-run normal)",get:i=>i.commodity.ironOre},{key:"gold",label:"Gold",dp:1,vol:.008,title:"Gold price index (100 is the long-run normal)",get:i=>i.commodity.gold},{key:"oil",label:"Oil",dp:1,vol:.014,title:"Oil price index (100 is the long-run normal)",get:i=>i.commodity.oil},{key:"lng",label:"LNG",dp:1,vol:.011,title:"LNG price index (100 is the long-run normal)",get:i=>i.commodity.lng},{key:"wheat",label:"Wheat",dp:1,vol:.011,title:"Wheat price index (100 is the long-run normal)",get:i=>i.commodity.wheat},{key:"beef",label:"Beef",dp:1,vol:.008,title:"Beef price index (100 is the long-run normal)",get:i=>i.commodity.beef},{key:"wineBulk",label:"Bulk wine",dp:1,vol:.006,title:"Bulk wine price index (100 is the long-run normal)",get:i=>i.commodity.wineBulk}];function Rp(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Cp=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0},Ip=i=>Math.sqrt(-2*Math.log(1-i()*.999999))*Math.cos(2*Math.PI*i()),zb=(i,e,t)=>Math.max(e,Math.min(t,i)),Pp=i=>({comm:i.world.commodityPrices,conf:i.national.businessConfidence,bond:i.national.bondYield,fsi:i.national.fsi});function Dp(i){return{shares:1e3,last:Pp(i),prev:null,values:null}}function Lp(i,e,t){let n=Pp(e),s=i.last,r=Rp(Cp(`${t}:shares:${e.month}`)),o=.45+.3*((n.comm/s.comm-1)*100)+.12*(n.conf-s.conf)-3*(n.bond-s.bond)-.2*(n.fsi-s.fsi)+1.6*Ip(r),a={shares:i.shares*(1+zb(o,-18,12)/100),last:n,prev:i.values,values:null};return a.values=vu(e,a),a}function vu(i,e){return Object.fromEntries(xu.map(t=>[t.key,t.get(i,e)]))}function Np(i,e,{n:t=21,vol:n=.01,abs:s=!1,seed:r=1,jumpDay:o=null}={}){let l=Rp(r),a=[],c=s?n*10:n*Math.abs(i||1),h=0,u=[];for(let d=0;d<t;d++)h+=Ip(l)*c,u.push(h);for(let d=0;d<t;d++){let f=(d+1)/t,p=o==null?i+(e-i)*f:i+(e-i)*(.25*f+.75*(d>=o?1:0));a.push(p+u[d]-u[t-1]*f)}return a[t-1]=e,a}function Fp(i){return i.some(e=>e.kind==="rba"&&e.major)?2:i.some(e=>e.kind==="shock")?9:i.some(e=>e.kind==="treasury"&&e.major)?6:null}var kp=(i,e,t)=>Cp(`${i}:${e}:${t}`);var Up=1;var zp=[{key:"purchasesAdj",label:"Government spending",hint:"Roads, hospitals, defence, services",unit:"% of GDP",scale:100,min:-.03,max:.04,step:.001,base:0,signed:!0},{key:"transfersAdj",label:"Payments to households",hint:"Pensions, benefits, cost-of-living payments",unit:"% of GDP",scale:100,min:-.02,max:.03,step:.001,base:0,signed:!0},{key:"companyTax",label:"Company tax rate",hint:"Tax on business profits",unit:"%",scale:100,min:.2,max:.4,step:.005,base:.3},{key:"gst",label:"GST",hint:"Tax on most goods and services",unit:"%",scale:100,min:.05,max:.15,step:.005,base:.1}],Gb=Object.fromEntries(zp.map(i=>[i.key,i])),_u=[{id:"drought",label:"Drought",supply:!0},{id:"floods",label:"Floods",supply:!0},{id:"cyclone",label:"Cyclone",supply:!0},{id:"bushfires",label:"Bushfires",supply:!0},{id:"china_property_slump",label:"Chinese property slump"},{id:"commodity_supercycle",label:"Commodity boom"},{id:"global_financial_crisis",label:"Global financial crisis"},{id:"oil_shock",label:"Oil price shock",supply:!0},{id:"housing_frenzy",label:"Housing frenzy"},{id:"tourism_surge",label:"Tourism surge"}],Bp=(i,e)=>Math.round(i/e)*e,Op=(i,e,t)=>Math.max(e,Math.min(t,i)),xs=class i{constructor(e={}){if(e.save){if(e.save.v!==Up)throw new Error("This save is from a different version of the hub.");this.eco=Fc.deserialize(e.save.eco),this.budgetDone=e.save.budgetDone||null,this.seed=e.save.seed,this.snap=this.eco.snapshot(),this.market=e.save.market||null}else this.seed=e.seed??2027,this.eco=new Fc({seed:this.seed,seats:e.seats,rbaStance:e.rbaStance,treasurerStyle:e.treasurerStyle}),this.budgetDone=null,this.snap=this.eco.advanceMonth();this.market||(this.market=Dp(this.snap),this.market.values=vu(this.snap,this.market)),this.lastNews=[]}get seats(){return this.snap.seats}get history(){return this.eco.history}get month(){return this.snap.month}get dateLabel(){return`${this.snap.calendar.monthName} ${this.snap.calendar.year}`}news(e=0){return this.eco.newsSince(e)}site(e){return this.eco.snapshot(e)}delta(e){let t=this.history;if(t.length<2)return 0;let n=t[t.length-1][e],s=t[t.length-2][e];return typeof n=="number"&&typeof s=="number"?n-s:0}comingUp(){let e=[],t=this.snap.calendar;t.rbaMeetingIn!=null&&e.push({kind:"rba",inMonths:t.rbaMeetingIn,label:"Reserve Bank meets"});let n=+this.snap.date.slice(5),s=r=>(r-n+12)%12||12;return e.push({kind:"budget",inMonths:s(5),label:"Budget"}),e.push({kind:"myefo",inMonths:s(12),label:"Mid-year update"}),e.sort((r,o)=>r.inMonths-o.inMonths)}setSeat(e,t){this.eco.setSeat(e,t),this._refresh()}setRbaStance(e){this.eco.setRbaStance(e),this._refresh()}setTreasurerStyle(e){this.eco.setTreasurerStyle(e),this._refresh()}gate(){let e=this.snap.calendar.next,t=this.snap.seats;return t.rba==="player"&&e.rbaMeeting&&t.pendingCash===null?{seat:"rba",date:e.date}:t.treasurer==="player"&&e.budget&&this.budgetDone!==e.date?{seat:"treasurer",date:e.date}:null}rbaAdvice(){return this.eco.rbaAdvice()}decideRate(e){let t=Op(Bp(e,.05),.1,15);return this.eco.setCashRate(+t.toFixed(2)),this._refresh(),+t.toFixed(2)}clearRateDecision(){this.eco.setSeat("rba","auto"),this.eco.setSeat("rba","player"),this._refresh()}fiscal(){let e=this.eco.sim.policy,t=this.snap.budget.pendingBudget||{},n=this.eco.ms.fiscal||{};return zp.map(s=>{let r=typeof n[s.key]=="number"?n[s.key]:e[s.key];return{...s,current:r,pending:typeof t[s.key]=="number"?t[s.key]:null}})}decideFiscal(e,t="now",n=null){let s=Object.fromEntries(this.fiscal().map(a=>[a.key,a.current])),r={},o=[];for(let[a,c]of Object.entries(e)){let h=Gb[a];if(!h)throw new Error("Unknown lever: "+a);let u=+Op(Bp(c,h.step),h.min,h.max).toFixed(5);Math.abs(u-s[a])<h.step/2||(r[a]=u,o.push(Hb(h,s[a],u)))}if(t==="budget"&&(this.budgetDone=this.snap.calendar.next.budget?this.snap.calendar.next.date:this.budgetDone),!o.length)return this._refresh(),[];let l=n||(t==="budget"?"Budget":"Treasurer acts");return this.eco.setFiscal(r,{effective:t,note:`${l}: ${o.join("; ")}.`}),this._refresh(),o}passBudget(){this.snap.calendar.next.budget&&(this.budgetDone=this.snap.calendar.next.date)}triggerEvent(e){let t=_u.find(s=>s.id===e);if(!t)throw new Error("Unknown event: "+e);let n=this.eco.injectShock({id:e,supply:!!t.supply});return this._refresh(),n}step(){let e=this.gate();if(e)return{blocked:e};let t=this.snap.month;return this.snap=this.eco.advanceMonth(),this.market=Lp(this.market,this.snap,this.seed),this.lastNews=this.eco.newsSince(t+1),{snap:this.snap,news:this.lastNews}}markets(){let e=this.market,t=Fp(this.lastNews);return xu.map(n=>{let s=e.values[n.key],r=e.prev?e.prev[n.key]:s;return{...n,from:r,to:s,path:Np(r,s,{vol:n.vol,abs:n.abs,seed:kp(this.seed,n.key,this.snap.month),jumpDay:t})}})}serialize(){return{v:Up,seed:this.seed,savedAt:this.snap.date,budgetDone:this.budgetDone,market:this.market,eco:this.eco.serialize()}}static load(e){return new i({save:e})}_refresh(){this.snap=this.eco.snapshot()}};function Hb(i,e,t){let n=(t-e)*i.scale;if(i.signed){let s=n>0?"up":"down";return`${i.label.toLowerCase()} ${s} ${Math.abs(n).toFixed(1)}% of GDP`}return`${i.label} ${n>0?"raised":"cut"} from ${(e*i.scale).toFixed(1)}% to ${(t*i.scale).toFixed(1)}%`}function ee(i,e,...t){let n=document.createElement(i);if(e)for(let[s,r]of Object.entries(e))r===!1||r==null||(s==="class"?n.className=r:s==="text"?n.textContent=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):r===!0?n.setAttribute(s,""):n.setAttribute(s,r));return Qt(n,t)}function Qt(i,...e){for(let t of e.flat(1/0))t===!1||t==null||t===""||i.append(t.nodeType?t:document.createTextNode(String(t)));return i}var jn=i=>{for(;i.firstChild;)i.removeChild(i.firstChild);return i},Gp="\u2212",bu=(i,e=1)=>(i<0?Gp:"")+Math.abs(i).toFixed(e),yt=(i,e=1)=>bu(i,e)+"%",pr=(i,e=1,t="")=>(i>0?"+":i<0?Gp:"")+Math.abs(i).toFixed(e)+t,Hp=i=>"US"+(i*100).toFixed(1)+"\xA2",Vp=["January","February","March","April","May","June","July","August","September","October","November","December"],Wp=i=>`${Vp[+i.slice(5)-1]} ${i.slice(0,4)}`,Xp=(i,e)=>Vp[(+i.slice(5)-1+e)%12],ac=i=>i<=0?"this month":i===1?"next month":`in ${i} months`;function Yp(i,e,t,n={}){let s=Math.min(window.devicePixelRatio||1,2),r=i.clientWidth||340,o=i.clientHeight||210;i.width=r*s,i.height=o*s;let l=i.getContext("2d");l.scale(s,s),l.clearRect(0,0,r,o);let a=getComputedStyle(document.documentElement),c=a.getPropertyValue("--ink").trim()||"#f6ead0",h=a.getPropertyValue("--accent").trim()||"#c9a65b",u=n.scale||1,d=e.map(E=>({date:E.date,v:E[t]*u})).filter(E=>Number.isFinite(E.v)),f=44,p=12,y=12,g=24;if(l.font='12px "Alegreya Sans", system-ui, sans-serif',d.length<2){l.fillStyle=c,l.globalAlpha=.7,l.fillText("The chart fills in as months pass.",f,o/2);return}let m=Math.min(...d.map(E=>E.v)),v=Math.max(...d.map(E=>E.v));n.band&&(m=Math.min(m,n.band[0]),v=Math.max(v,n.band[1]));let b=n.minSpan||1;if(v-m<b){let E=(v+m)/2;m=E-b/2,v=E+b/2}let _=(v-m)*.1;m-=_,v+=_;let T=E=>f+E/(d.length-1)*(r-f-p),A=E=>y+(1-(E-m)/(v-m))*(o-y-g);n.band&&(l.fillStyle=h,l.globalAlpha=.22,l.fillRect(f,A(n.band[1]),r-f-p,A(n.band[0])-A(n.band[1])),l.globalAlpha=1);let P=Vb((v-m)/4);l.strokeStyle=c,l.fillStyle=c,l.lineWidth=1,l.textAlign="right",l.textBaseline="middle";for(let E=Math.ceil(m/P)*P;E<=v;E+=P)l.globalAlpha=Math.abs(E)<1e-9?.55:.14,l.beginPath(),l.moveTo(f,A(E)),l.lineTo(r-p,A(E)),l.stroke(),l.globalAlpha=.8,l.fillText(Wb(E,P),f-6,A(E));l.textAlign="center",l.textBaseline="alphabetic";let I=d.length/12,S=I>24?10:I>10?5:I>5?2:1;d.forEach((E,R)=>{!E.date.endsWith("-01")||+E.date.slice(0,4)%S||(l.globalAlpha=.14,l.beginPath(),l.moveTo(T(R),y),l.lineTo(T(R),o-g),l.stroke(),l.globalAlpha=.8,l.fillText(E.date.slice(0,4),T(R),o-7))}),l.globalAlpha=1,l.strokeStyle=c,l.lineWidth=2,l.lineJoin="round",l.beginPath(),d.forEach((E,R)=>R?l.lineTo(T(R),A(E.v)):l.moveTo(T(R),A(E.v))),l.stroke();let x=d[d.length-1];l.fillStyle=h,l.beginPath(),l.arc(T(d.length-1),A(x.v),4,0,Math.PI*2),l.fill()}function Vb(i){let e=Math.pow(10,Math.floor(Math.log10(i))),t=i/e;return(t>5?10:t>2?5:t>1?2:1)*e}var Wb=(i,e)=>(i<0?"\u2212":"")+Math.abs(i).toFixed(e<1?e<.1?2:1:0);var Mu=[{id:"off",label:"Map"},{id:"unemployment",label:"Jobs",title:"Unemployment rate",get:i=>i.unemployment,show:i=>bu(i,1)+"% unemployed",minSpan:.8,lowGood:!0},{id:"gsp",label:"Growth",title:"State growth this quarter",get:i=>i.gsp,show:i=>pr(i,1,"%")+" growth",minSpan:1},{id:"housing",label:"Housing",title:"Median dwelling price",get:i=>i.medianPrice,show:i=>"$"+Math.round(i)+"k median home",minSpan:300,neutral:!0},{id:"rain",label:"Rain",title:"Rainfall against normal",get:i=>i.weather.rainfallAnomaly,show:i=>i>.25?"Wetter than usual":i<-.25?"Drier than usual":"Normal rain",fixed:[-1,1],rain:!0}],oc={good:["#2f7f8f","#e8d9b8","#8f2a3a"],neutral:["#e8d9b8","#c9a65b","#7a1f2a"],rain:["#b5532d","#e8d9b8","#23406b"]},$p=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));function Xb(i,e){e=Math.max(0,Math.min(1,e));let t=$p(i[e<.5?0:1]),n=$p(i[e<.5?1:2]),s=e<.5?e*2:e*2-2+1;return"#"+t.map((r,o)=>Math.round(r+(n[o]-r)*s).toString(16).padStart(2,"0")).join("")}var lc=class{constructor(e){this.oz=e,this.id="off",this.base={colours:{...e.S.palette.stateColours},wash:e.S.terrain.stateWash},this.vals={};let t=Object.fromEntries(e.G.states.map(n=>[n.name.toUpperCase(),n.code]));for(let n of document.querySelectorAll("#labels .lbl-state")){let s=t[n.textContent.trim()];if(!s)continue;let r=document.createElement("span");r.className="lbl-val",r.hidden=!0,n.appendChild(r),this.vals[s]=r}}set(e,t){this.id=e,this.update(t,!0)}update(e,t=!1){let n=Mu.find(h=>h.id===this.id),s=this.oz.S;if(!n||n.id==="off"){if(t){Object.assign(s.palette.stateColours,this.base.colours),s.terrain.stateWash=this.base.wash;for(let h of Object.values(this.vals))h.hidden=!0;this.oz.recolour()}return}let r=Object.keys(e.states),o=r.map(h=>n.get(e.states[h])),l=Math.min(...o),a=Math.max(...o);if(n.fixed)[l,a]=n.fixed;else if(a-l<n.minSpan){let h=(a+l)/2;l=h-n.minSpan/2,a=h+n.minSpan/2}let c=n.rain?oc.rain:n.neutral?oc.neutral:n.lowGood?oc.good:[...oc.good].reverse();r.forEach((h,u)=>{s.palette.stateColours[h]=Xb(c,(o[u]-l)/(a-l)),this.vals[h]&&(this.vals[h].textContent=n.show(o[u]),this.vals[h].hidden=!1)}),s.terrain.stateWash=.5,this.oz.recolour()}};var Yb=63,$b="\u2212",qp=(i,e)=>(i<0?$b:"")+Math.abs(i).toLocaleString("en-AU",{minimumFractionDigits:e.dp,maximumFractionDigits:e.dp})+(e.unit||""),cc=class{constructor(e){this.root=e,this.cells={},this.timer=null,this.idle=null,this.calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}reset(e){clearInterval(this.timer),clearInterval(this.idle),jn(this.root),this.cells={},Qt(this.root,ee("div",{class:"mk-tag",title:"Month-end values are the economy's own. The daily moves between them, and the share index, are illustrative."},"Markets"));for(let t of e.markets()){let n=ee("span",{class:"mk-v",text:qp(t.to,t)}),s=ee("span",{class:"mk-c"}),r=ee("canvas",{class:"mk-s",width:96,height:32,"aria-hidden":"true"}),o=ee("div",{class:"mk",title:t.title},ee("span",{class:"mk-k",text:t.label}),n,s,r);Qt(this.root,o),this.cells[t.key]={t,cell:o,val:n,chg:s,spark:r,hist:[t.from,t.to],shown:t.to,open:t.from},this._paint(this.cells[t.key],t.to,0)}this._idle()}play(e,t){clearInterval(this.timer),clearInterval(this.idle);let n=e.markets(),s=n[0].path.length;for(let l of n){let a=this.cells[l.key];a&&(a.open=l.from,a.t=l)}let r=l=>{for(let a of n){let c=this.cells[a.key];c&&this._tick(c,a.path[l])}};if(this.calm||t<150){for(let l=0;l<s;l++)r(l);this._idle();return}let o=0;this.timer=setInterval(()=>{r(o++),o>=s&&(clearInterval(this.timer),this._idle())},Math.max(16,t*.9/s))}_idle(){clearInterval(this.idle),!this.calm&&(this.idle=setInterval(()=>{let e=Object.keys(this.cells),t=this.cells[e[Math.floor(Math.random()*e.length)]],n=t.hist[t.hist.length-1],s=(t.t.abs?t.t.vol*10:t.t.vol*Math.abs(n))*.25*(Math.random()*2-1);this._paint(t,t.shown===n?n+s:n,t.shown===n?s:n-t.shown,!1)},700))}_tick(e,t){let n=t-e.shown;e.hist.push(t),e.hist.length>Yb&&e.hist.shift(),this._paint(e,t,n,!0)}_paint(e,t,n,s=!0){e.shown=t,e.val.textContent=qp(t,e.t);let r=e.t.abs?t-e.open:(t/e.open-1)*100,o=Math.abs(r)<(e.t.abs?.005:.05);e.chg.textContent=o?"\u2013":(r>0?"\u25B2":"\u25BC")+Math.abs(r).toFixed(e.t.abs?2:1)+(e.t.abs?"":"%"),e.chg.className="mk-c "+(o?"":r>0?"up":"down"),n&&!this.calm&&(e.cell.classList.remove("flash-up","flash-down"),e.cell.offsetWidth,e.cell.classList.add(n>0?"flash-up":"flash-down")),s&&this._spark(e)}_spark(e){let t=e.spark.getContext("2d"),n=e.spark.width,s=e.spark.height,r=e.hist;if(t.clearRect(0,0,n,s),r.length<2)return;let o=Math.min(...r),l=Math.max(...r);l-o<1e-9&&(l+=1,o-=1);let a=u=>2+u/(r.length-1)*(n-6),c=u=>3+(1-(u-o)/(l-o))*(s-6),h=getComputedStyle(document.documentElement);t.strokeStyle=(r[r.length-1]>=r[0]?h.getPropertyValue("--good"):h.getPropertyValue("--bad")).trim()||"#fff",t.lineWidth=2,t.lineJoin="round",t.beginPath(),r.forEach((u,d)=>d?t.lineTo(a(d),c(u)):t.moveTo(a(d),c(u))),t.stroke(),t.fillStyle=t.strokeStyle,t.beginPath(),t.arc(a(r.length-1),c(r[r.length-1]),2.5,0,Math.PI*2),t.fill()}};var Kp="ozbot.hub.autosave.v1",hc=[{label:"1\xD7",ms:3e3},{label:"2\xD7",ms:1200},{label:"4\xD7",ms:400}],wu=[{key:"cash",label:"Cash rate",get:i=>i.national.cash,show:i=>yt(i,2),d:2,title:"Reserve Bank cash rate",minSpan:1},{key:"cpi",label:"Inflation",get:i=>i.national.cpi,show:i=>yt(i),title:"Inflation over the year (CPI), with the 2 to 3% target",band:[2,3],minSpan:2},{key:"unemployment",label:"Unemployment",get:i=>i.national.unemployment,show:i=>yt(i),title:"Unemployment rate",minSpan:1},{key:"gdpGrowth",label:"Growth",get:i=>i.national.gdpGrowth,show:i=>yt(i),title:"Real GDP growth over the year",minSpan:2},{key:"wageGrowth",label:"Wages",get:i=>i.national.wageGrowth,show:i=>yt(i),title:"Wage growth over the year",minor:!0,minSpan:2},{key:"mortgageRate",label:"Mortgage rate",get:i=>i.national.mortgageRate,show:i=>yt(i,2),d:2,title:"Variable mortgage rate",minor:!0,minSpan:1},{key:"dwellingPrices",label:"House prices",get:i=>i.national.dwellingPriceYoY,show:i=>pr(i,1,"%"),title:"Dwelling price index (start of 2027 is about 100)",noDelta:!0,minor:!0,minSpan:10},{key:"aud",label:"Dollar",get:i=>i.national.aud,show:i=>Hp(i),title:"Australian dollar in US cents",scale:100,d:1,minSpan:5},{key:"budgetGDP",label:"Budget balance",get:i=>i.budget.budgetGDP,show:i=>yt(i),title:"Budget balance, % of GDP (below zero is a deficit)",minSpan:2},{key:"debtGDP",label:"Govt debt",get:i=>i.budget.debtGDP,show:i=>yt(i,0),title:"Commonwealth gross debt, % of GDP",d:0,minSpan:5}],qb=Object.fromEntries(wu.map(i=>[i.key,i]));function Zp(i){let e=k=>document.getElementById(k),t={top:e("topbar"),seats:e("seats"),drawer:e("drawer"),side:e("side"),bottom:e("bottombar"),welcome:e("welcome"),toast:e("hubToast")},n={game:null,playing:!1,speed:0,timer:null,drawer:null,side:null,lens:"off",menu:!1,events:!1,draftRate:null,draftFiscal:{},dragging:!1,lastNews:null},s=new lc(i),r=new cc(e("markets"));function o(k,he=3200){t.toast.textContent=k,t.toast.style.opacity=1,clearTimeout(o.t),o.t=setTimeout(()=>t.toast.style.opacity=0,he)}let l=()=>n.game.snap,a=()=>n.game.gate();function c(){try{localStorage.setItem(Kp,JSON.stringify(n.game.serialize()))}catch{}}function h(){try{let k=localStorage.getItem(Kp);return k?JSON.parse(k):null}catch{return null}}function u(k){n.playing=k,clearTimeout(n.timer),k?n.timer=setTimeout(d,hc[n.speed].ms):n.game&&c(),te()}function d(){f()&&n.playing&&(n.timer=setTimeout(d,hc[n.speed].ms))}function f(){let k=n.game.step();if(k.blocked)return n.playing=!1,clearTimeout(n.timer),b(k.blocked.seat),o(k.blocked.seat==="rba"?"The Reserve Bank Board is meeting. The Governor's decision is needed.":"It is Budget time. The Treasurer's decision is needed."),Y(),!1;k.news.length&&(n.lastNews=k.news.filter(Me=>Me.major).pop()||k.news[k.news.length-1]),l().seats.pendingCash===null&&(n.draftRate=null),p(),r.play(n.game,n.playing?hc[n.speed].ms:1400),l().monthInQuarter===2&&c();let he=a();return he&&n.playing&&(n.playing=!1,clearTimeout(n.timer),b(he.seat)),Y(),!0}function p(){let k=l();i.S.lighting.autoTime=!1,i.S.lighting.month=+k.date.slice(5),n.lens==="off"?i.recolour():s.update(k)}function y(){let k=l(),he=k.season[0].toUpperCase()+k.season.slice(1);Qt(jn(t.top),ee("div",{id:"brand"},ee("div",{class:"date",text:n.game.dateLabel}),ee("div",{class:"sub",text:`${he} \xB7 ${k.financialYear} financial year`})),ee("div",{id:"inds"},wu.map(Me=>{let N=Me.get(k),J=Me.noDelta?0:n.game.delta(Me.key)*(Me.scale||1),Q=Me.d??1,q=Math.abs(J)>=.5*Math.pow(10,-Q);return ee("button",{class:"ind"+(Me.minor?" minor":"")+(n.side?.type==="chart"&&n.side.key===Me.key?" sel":""),title:Me.title+". Click for the chart.",onclick:()=>R({type:"chart",key:Me.key})},ee("span",{class:"k",text:Me.label}),ee("span",{class:"v"},Me.show(N),q?ee("span",{class:"d",text:(J>0?"\u25B2":"\u25BC")+Math.abs(J).toFixed(Q)}):null))})),ee("button",{id:"menuBtn","aria-expanded":n.menu?"true":"false",onclick:()=>{n.menu=!n.menu,g()}},"MENU")),g()}function g(){if(document.getElementById("menu")?.remove(),!n.menu)return;let k=(he,Me)=>ee("button",{onclick:()=>{n.menu=!1,g(),Me()}},he);Qt(document.body,ee("div",{id:"menu",class:"hub"},k("New game",()=>fe(!0)),k("Save to a file",ye),k("Load from a file",de),k(document.body.classList.contains("show-style")?"Hide map style sliders":"Map style sliders",()=>document.body.classList.toggle("show-style")),k(document.body.classList.contains("show-fps")?"Hide frame rate":"Show frame rate",()=>document.body.classList.toggle("show-fps")),k("How to move the map",()=>{let he=document.getElementById("help");he.style.display=he.style.display==="none"?"":"none"})))}function m(){let k=l(),he=a(),Me=k.calendar.rbaMeetingIn,N=(Q,q,Z,ae)=>ee("button",{class:"seat"+(he?.seat===Q?" wait":"")+(n.drawer===Q?" open":""),onclick:()=>n.drawer===Q?_():b(Q)},ee("div",{class:"who",text:q}),ee("span",{class:"mode"+(Z==="player"?" you":""),text:Z==="player"?"You":"Autopilot"}),ae.map(ce=>ee("div",{class:"line",text:ce}))),J=k.seats.pendingCash;Qt(jn(t.seats),N("rba","Reserve Bank",k.seats.rba,[`Cash rate ${yt(k.national.cash,2)}. The Board meets ${ac(Me)}.`,k.seats.rba==="player"?J===null?he?.seat==="rba"?"Your decision is needed.":"No decision lodged yet.":`Your decision: ${yt(J,2)}.`:`${ii[k.seats.rbaStance].label} Board.`]),N("treasurer","Treasury",k.seats.treasurer,[`Budget ${v(k.budget.budgetGDP)}. Debt ${yt(k.budget.debtGDP,0)} of GDP.`,k.seats.treasurer==="player"?he?.seat==="treasurer"?"Your Budget is needed.":k.budget.pendingBudget?"Budget measures start on 1 July.":"Budget in May. Emergency measures any time.":`${qi[k.seats.treasurerStyle].label} Treasurer.`]))}let v=k=>Math.abs(k)<.05?"in balance":`${k<0?"deficit":"surplus"} ${yt(Math.abs(k))} of GDP`;function b(k){n.drawer=k,m(),T()}function _(){n.drawer=null,m(),T()}function T(){t.drawer.hidden=!n.drawer,n.drawer&&Qt(jn(t.drawer),n.drawer==="rba"?x():E())}let A=(k,he)=>ee("div",{class:"head"},ee("h2",{text:k}),ee("button",{class:"x","aria-label":"Close",onclick:he},"\xD7")),P=(k,he,Me)=>ee("div",{class:"seg",role:"group","aria-label":"Who holds this seat"},ee("button",{class:he==="auto"?"on":"",onclick:()=>{n.game.setSeat(k,"auto"),Y()}},"Autopilot"),ee("button",{class:he==="player"?"on":"",onclick:()=>{n.game.setSeat(k,"player"),Y()}},Me)),I=(k,he=5)=>{let Me=n.game.news(0).filter(N=>N.kind===k).slice(-he).reverse();return Me.length?ee("ul",{class:"log"},Me.map(S)):ee("p",{class:"dim small",text:"Nothing yet."})},S=k=>ee("li",null,ee("div",{class:"when",text:`${Wp(k.date)} \xB7 ${k.source}`}),ee("div",{class:"hl",text:k.headline}),k.why?ee("div",{class:"why",text:k.why}):null);function x(){let k=l(),he=a(),Me=k.seats.rba,N=n.game.rbaAdvice(),J=k.national.cash,Q=Xp(k.date,N.meetingIn),q=[A("Reserve Bank of Australia",_),P("rba",Me,"You are Governor"),ee("h3",{text:"Cash rate"}),ee("div",{class:"big",text:yt(J,2)}),ee("div",{class:"kv",style:"margin-top:10px"},ee("span",{text:"Inflation (target 2 to 3%)"}),ee("span",{class:"v",text:yt(k.national.cpi)}),ee("span",{text:"Underlying inflation"}),ee("span",{class:"v",text:yt(k.national.underlying)}),ee("span",{text:"Unemployment"}),ee("span",{class:"v",text:yt(k.national.unemployment)}),ee("span",{text:"Growth over the year"}),ee("span",{class:"v",text:yt(k.national.gdpGrowth)}),ee("span",{text:"Next Board meeting"}),ee("span",{class:"v",text:`${Q} (${ac(N.meetingIn)})`}))];if(Me==="auto")q.push(ee("h3",{text:"The autopilot Board"}),ee("div",{class:"row"},ee("label",{for:"stance",text:"Leaning"}),ee("select",{id:"stance",onchange:Z=>{n.game.setRbaStance(Z.target.value),Y()}},Object.entries(ii).map(([Z,ae])=>ee("option",{value:Z,selected:Z===k.seats.rbaStance},ae.label)))),ee("p",{class:"dim small",text:`A ${ii[k.seats.rbaStance].label.toLowerCase()} Board ${ii[k.seats.rbaStance].note}.`}),ee("div",{class:"advice"},ee("div",{text:`Likely in ${Q}: ${N.change>.001?"a rise":N.change<-.001?"a cut":"no change"}, to ${yt(N.rate,2)}.`}),ee("div",{class:"dim small",text:N.why})));else{let Z=n.draftRate??k.seats.pendingCash??J,ae=Z-J,ce=Ne=>ee("button",{onclick:()=>{n.draftRate=Math.max(.1,Math.min(15,+(Z+Ne).toFixed(2))),T()}},pr(Ne,2)),ge=k.seats.pendingCash;q.push(he?.seat==="rba"?ee("div",{class:"ask",text:`The Board meets in ${Q}. Set the cash rate, then confirm, and the clock can move on.`}):null,ee("h3",{text:`Your decision for the ${Q} meeting`}),ee("div",{class:"rate"},ce(-.25),ce(-.05),ee("div",{class:"big",id:"draftRate",text:yt(Z,2)}),ce(.05),ce(.25)),ee("p",{class:"small",text:Math.abs(ae)<.001?"No change from today's rate.":`${ae>0?"A rise":"A cut"} of ${Math.abs(ae).toFixed(2)} points from ${yt(J,2)}.`}),ee("div",{class:"advice"},ee("div",{text:`Staff advice: ${yt(N.rate,2)}.`}),ee("div",{class:"dim small",text:N.why})),ee("div",{class:"row"},ee("button",{class:"primary",id:"confirmRate",onclick:()=>{let Ne=n.game.decideRate(Z);n.draftRate=null,o(`Decision lodged for ${Q}: ${yt(Ne,2)}.`),Y()}},ge!==null&&Math.abs(ge-Z)<.001?"Decision lodged":"Confirm decision"),ee("button",{onclick:()=>{n.draftRate=N.rate,T()}},"Use staff advice"),ee("button",{onclick:()=>{n.draftRate=J,T()}},"Hold")),ge!==null?ee("p",{class:"dim small",text:`Lodged: ${yt(ge,2)}. You can change it until the meeting.`}):null)}return q.push(ee("h3",{text:"Recent decisions"}),I("rba")),q}function E(){let k=l(),he=a(),Me=k.seats.treasurer,N=k.budget,J=[A("The Treasury",_),P("treasurer",Me,"You are Treasurer"),ee("h3",{text:"The books"}),ee("div",{class:"kv"},ee("span",{text:"Budget balance"}),ee("span",{class:"v",text:yt(N.budgetGDP)+" of GDP"}),ee("span",{text:"Revenue"}),ee("span",{class:"v",text:yt(N.revenueGDP)+" of GDP"}),ee("span",{text:"Spending"}),ee("span",{class:"v",text:yt(N.spendingGDP)+" of GDP"}),ee("span",{text:"Government debt"}),ee("span",{class:"v",text:yt(N.debtGDP)+" of GDP"}))];if(Me==="auto")J.push(ee("h3",{text:"The autopilot Treasurer"}),ee("div",{class:"row"},ee("label",{for:"style",text:"Style"}),ee("select",{id:"style",onchange:Q=>{n.game.setTreasurerStyle(Q.target.value),Y()}},Object.entries(qi).map(([Q,q])=>ee("option",{value:Q,selected:Q===k.seats.treasurerStyle},q.label)))),ee("p",{class:"dim small",text:"Brings down a Budget each May that starts on 1 July, and sends emergency help when the economy shrinks sharply."}));else{let C=function(){let F=ce();Ne.disabled=!F,M.disabled=!Object.keys(n.draftFiscal).length,Q||(He.disabled=!F)},Q=he?.seat==="treasurer",q=n.game.fiscal(),Z=F=>n.draftFiscal[F.key]??F.pending??F.current,ae=(F,j)=>F.signed?pr((j-F.base)*F.scale,1,"% of GDP"):yt(j*F.scale,1),ce=()=>q.some(F=>Math.abs(Z(F)-(F.pending??F.current))>=F.step/2);J.push(Q?ee("div",{class:"ask",text:"It is Budget time. Set your measures and deliver the Budget, or leave things as they are. Budget measures start on 1 July."}):null,ee("h3",{text:"Your measures"}),q.map(F=>{let j=ee("span",{class:"val",text:ae(F,Z(F))}),X=ee("div",{class:"note"}),ve=()=>{let re=Z(F),Ee=[`Now ${ae(F,F.current)}.`];F.pending!==null&&Ee.push(`From 1 July ${ae(F,F.pending)}.`),Qt(jn(X),Ee.join(" "),Math.abs(re-(F.pending??F.current))>=F.step/2?ee("span",{class:"chg",text:` Your change: ${ae(F,re)}.`}):"")};return ve(),ee("div",{class:"lever"},ee("div",{class:"top"},ee("label",{class:"name",for:"lv-"+F.key,text:F.label}),j),ee("input",{type:"range",id:"lv-"+F.key,min:F.min,max:F.max,step:F.step,value:Z(F),onpointerdown:()=>n.dragging=!0,onpointerup:()=>n.dragging=!1,oninput:re=>{n.draftFiscal[F.key]=+re.target.value,j.textContent=ae(F,+re.target.value),ve(),C()}}),ee("div",{class:"dim small",text:F.hint}),X)}));let ge=F=>{let j=Object.fromEntries(q.map(ve=>[ve.key,Z(ve)])),X=n.game.decideFiscal(j,F);n.draftFiscal={},o(X.length?F==="budget"?"Budget measures announced. They start on 1 July.":"Measures announced. They start this month.":"No changes made."),Y()},Ne=ee("button",{id:"fiscalNow",onclick:()=>ge("now")},"Start now"),He=ee("button",{id:"fiscalBudget",class:Q?"primary":"",onclick:()=>ge("budget")},Q?"Deliver the Budget":"Hold for 1 July"),w=Q?ee("button",{id:"fiscalPass",onclick:()=>{n.game.passBudget(),n.draftFiscal={},o("The Budget leaves settings as they are."),Y()}},"No changes"):null,M=ee("button",{onclick:()=>{n.draftFiscal={},T()}},"Reset");C(),J.push(ee("div",{class:"row"},He,Ne,w,M),ee("p",{class:"dim small",text:'"Start now" is for emergencies and takes effect this month. Income tax scales, excise and named programmes come later.'}))}return J.push(ee("h3",{text:"Recent announcements"}),I("treasury")),J}function R(k){n.side=k,U(),y()}function L(){n.side?.type==="site"&&(i.markers.selected=null),n.side=null,U(),y()}function U(){if(t.side.hidden=!n.side,!!n.side)if(jn(t.side),n.side.type==="site")Qt(t.side,H(n.side.id));else if(n.side.type==="news")Qt(t.side,A("News",L),ee("ul",{class:"log"},n.game.news(0).slice(-60).reverse().map(S)),n.game.news(0).length?null:ee("p",{class:"dim",text:"No news yet. Press Play."}));else{let k=qb[n.side.key],he=ee("canvas",{class:"chart",role:"img","aria-label":k.title});Qt(t.side,A(k.label,L),ee("p",{class:"dim small",text:k.title+"."}),he,ee("div",{class:"tabs"},wu.map(Me=>ee("button",{class:Me.key===k.key?"on":"",onclick:()=>R({type:"chart",key:Me.key})},Me.label)))),Yp(he,n.game.history,k.key,{band:k.band,scale:k.scale,minSpan:k.minSpan})}}let B={ironOre:"Iron ore",coal:"Coal",lng:"LNG",gold:"Gold",lithium:"Lithium",wheat:"Wheat",barley:"Barley",beef:"Beef",lamb:"Lamb",wool:"Wool",cotton:"Cotton",wineBulk:"Bulk wine",oil:"Oil"},G=k=>Math.abs(k-100)<.5?"normal":`${Math.abs(k-100).toFixed(0)}% ${k>100?"above":"below"} normal`,V=(k,he)=>he[k<.33?0:k<.66?1:2];function H(k){let he=n.game.site(k),Me=dr[k],N=qt[k],J=he.region.weather,Q=[],q=(Z,ae)=>Q.push(ee("span",{text:Z}),ee("span",{class:"v",text:ae}));q("Borrowing rate",yt(he.costs.financeRate,2)),q("Wage growth",yt(he.costs.wageGrowth)),q(`Unemployment in ${he.region.state}`,yt(he.region.unemployment)),q("Local confidence",`${Math.round(he.region.localConfidence)} (100 is normal)`);for(let[Z,ae]of Object.entries(he.commodity))q(`${B[Z]||Z} price`,G(ae));return q("Rain",J.rainfallAnomaly>.25?"Wetter than usual":J.rainfallAnomaly<-.25?"Drier than usual":"About normal"),q("Soil moisture",V(J.soilMoisture,["Dry","Fair","Good"])),J.fireDanger>.05&&q("Fire danger",V(J.fireDanger,["Low","High","Extreme"])),J.cycloneRisk>.05&&q("Cyclone risk",V(J.cycloneRisk,["Low","Raised","High"])),"snowDepth"in J&&q("Snow",J.snowDepth<.05?"None":V(J.snowDepth,["Thin cover","Good cover","Deep"])),he.costs.waterAllocation&&q("Murray water allocation",`${Math.round(he.costs.waterAllocation.murray)}%`),(N.kind==="hospitality"||N.kind==="developer")&&q("Visitors",G(he.region.tourism.domestic)),[A(`${Me.icon} ${N.title}`,L),ee("p",{class:"dim",text:`${N.town}, ${N.area} (${N.state}). ${Me.what}.`}),ee("h3",{text:`What this business faces in ${n.game.dateLabel}`}),ee("div",{class:"kv"},Q),he.shocks.length?[ee("h3",{text:"Events under way"}),ee("ul",{class:"log"},he.shocks.map(Z=>ee("li",null,ee("div",{class:"hl",text:Z.title}),ee("div",{class:"why",text:`${Z.severity[0].toUpperCase()+Z.severity.slice(1)}, ${Z.stage}.`}))))]:null,ee("h3",{text:"Play this business"}),ee("button",{disabled:!0},"Enter"),ee("p",{class:"dim small",text:`Not connected yet. It opens in milestone ${Me.milestone}. Until then it runs on its baseline and the numbers above are what it will be handed each month.`})]}window.addEventListener("oz:site",k=>{k.detail?R({type:"site",id:k.detail.id}):n.side?.type==="site"&&(n.side=null,U())});function te(){if(!n.game)return;let k=a(),he=l(),Me=n.game.comingUp()[0],N=n.lastNews;Qt(jn(t.bottom),ee("button",{id:"play",class:"primary",title:"Space",onclick:()=>k?b(k.seat):u(!n.playing)},k?"Decide":n.playing?"\u275A\u275A Pause":"\u25B6 Play"),ee("button",{id:"step",title:"Advance one month",disabled:n.playing,onclick:()=>f()},"+1 month"),ee("div",{class:"seg",role:"group","aria-label":"Speed"},hc.map((J,Q)=>ee("button",{class:Q===n.speed?"on":"",onclick:()=>{n.speed=Q,n.playing?u(!0):te()}},J.label))),ee("div",{id:"next",text:k?k.seat==="rba"?"Waiting for the Governor":"Waiting for the Treasurer":`${Me.label} ${ac(Me.inMonths)}`+(he.provisional?"":" \xB7 quarter confirmed")}),ee("button",{id:"ticker",title:"Open the news",onclick:()=>n.side?.type==="news"?L():R({type:"news"})},N?[ee("span",{class:"src",text:N.source}),N.headline]:ee("span",{class:"dim",text:"News appears here as the months pass."})),ee("div",{class:"seg",role:"group","aria-label":"Map lens"},Mu.map(J=>ee("button",{class:J.id===n.lens?"on":"",title:J.title||"The painted map",onclick:()=>{n.lens=J.id,s.set(J.id,l()),te()}},J.label))),ee("button",{id:"eventsBtn","aria-expanded":n.events?"true":"false",onclick:()=>{n.events=!n.events,oe()}},"Events")),oe()}function oe(){document.getElementById("events")?.remove(),n.events&&Qt(document.body,ee("div",{id:"events",class:"hub"},ee("div",{class:"dim small",text:"Set off an event to test the economy. Random events arrive in a later milestone."}),_u.map(k=>ee("button",{onclick:()=>{let he=n.game.triggerEvent(k.id);n.events=!1,o(`${he.title} begins next month.`),Y()}},k.label))))}function fe(k){u(!1);let he=N=>{Ie({seats:N}),t.welcome.hidden=!0},Me=(N,J,Q)=>ee("button",{onclick:()=>he(Q)},ee("span",{class:"t",text:N}),ee("span",{class:"s",text:J}));Qt(jn(t.welcome),ee("div",{class:"card",role:"dialog","aria-label":"Start a game"},ee("h1",{text:"OzBot"}),ee("p",{text:"Australia, January 2027. The cash rate is 4.85%, inflation is close to 4% and unemployment is 4.8%. Choose your seat. You can swap seats at any time."}),ee("div",{class:"choices"},Me("Reserve Bank Governor","Set the cash rate at eight meetings a year. An autopilot Treasurer runs the Budget.",{rba:"player",treasurer:"auto"}),Me("Treasurer","Bring down the Budget each May and act in emergencies. An autopilot Board sets rates.",{rba:"auto",treasurer:"player"}),Me("Both seats","Run rates and the Budget together.",{rba:"player",treasurer:"player"}),Me("Observe","Both seats on autopilot. Watch the economy run.",{rba:"auto",treasurer:"auto"})),k?ee("div",{class:"row",style:"margin-top:14px"},ee("button",{onclick:()=>t.welcome.hidden=!0},"Back to my game")):null)),t.welcome.hidden=!1}function Ie(k){let he=k.seed??Date.now()%1e6;ze(new xs({seed:he,seats:k.seats})),c()}function ze(k){clearTimeout(n.timer),Object.assign(n,{game:k,playing:!1,drawer:null,side:null,draftRate:null,draftFiscal:{},lastNews:k.news(0).filter(Me=>Me.major).pop()||null}),i.markers.selected=null,r.reset(k),p(),Y();let he=a();he&&b(he.seat)}function ye(){let k=ee("a",{href:URL.createObjectURL(new Blob([JSON.stringify(n.game.serialize())],{type:"application/json"})),download:`ozbot-${l().date}.json`});k.click(),setTimeout(()=>URL.revokeObjectURL(k.href),2e3),o("Game saved to your downloads folder.")}function de(){let k=ee("input",{type:"file",accept:".json,application/json"});k.addEventListener("change",async()=>{try{ze(xs.load(JSON.parse(await k.files[0].text()))),c(),o(`Loaded. It is ${n.game.dateLabel}.`)}catch{o("That file is not an OzBot save this version can read.")}}),k.click()}function Y(){y(),m(),n.dragging||T(),U(),te()}window.addEventListener("keydown",k=>{let he=k.target instanceof HTMLInputElement||k.target instanceof HTMLSelectElement||k.target instanceof HTMLTextAreaElement,Me=k.key.toLowerCase();if(Me==="h"||Me==="t"){k.stopPropagation();return}if(!(he||!n.game||!t.welcome.hidden)){if(k.key===" "&&!(k.target instanceof HTMLButtonElement)){k.preventDefault();let N=a();N?b(N.seat):u(!n.playing)}k.key==="Escape"&&(n.menu||n.events?(n.menu=n.events=!1,g(),oe()):n.side?L():n.drawer&&_())}},!0),window.addEventListener("beforeunload",()=>{n.game&&c()}),window.addEventListener("resize",()=>{n.side?.type==="chart"&&U()});let ne=new URLSearchParams(location.search),me=ne.has("new")?null:h(),De=!1;if(me)try{ze(xs.load(me)),De=!0,o(`Welcome back. It is ${n.game.dateLabel}. Press Play to carry on.`,5e3)}catch{}De||(ze(new xs({seed:+ne.get("seed")||2027})),fe(!1)),window.hub={st:n,strip:r,get game(){return n.game},step:f,setPlaying:u,openDrawer:b,openSide:R,newGame:Ie,renderAll:Y,lens:s}}if(window.oz&&window.oz.ready)try{Zp(window.oz)}catch(i){console.error(i);let e=document.getElementById("loading");e.style.display="grid",e.textContent="The hub could not start: "+i.message}})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lil-gui/dist/lil-gui.esm.js:
  (**
   * lil-gui
   * https://lil-gui.georgealways.com
   * @version 0.20.0
   * @author George Michael Brower
   * @license MIT
   *)
*/
