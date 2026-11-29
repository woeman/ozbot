(()=>{var Em={Ystar0:675,shares:{C:.51,I:.19,Gc:.22,Gi:.05,X:.25,M:.22},dwellShareOfI:.27,alpha:.35,alphaG:.05,delta:.01,deltaG:.0115,KY:12,KgY:3.1,gA:.0015,popGrowthQ:.00375,uStar0:4.5,frictional:1.5,okun:.6,uAdjust:.6,mpc:.72,omega:.75,thetaC:.8,epsW:1,houseWealthEl:.1,sL:.53,payout:.4,tInc:.235,tCo:.3,tCoEffFactor:.35,gst:.1,gstCoverage:.62,otherTax:.033,transfers0:.079,ubShare0:.009,thetaI:3,accel:1.5,lambdaI:.5,etaX:.5,etaM:.6,importShares:{C:.2,I:.35,G:.1,X:.2},wcExports:.6,energyImportShare:.12,phNeg:.25,phPos:.5,phConv:.12,expAdapt:.3,expAnchor:.12,piTarget:2.5,passThrough:.2,energyCost:.03,rNeutralCash:1,spreadMortgage:2.6,spreadBusiness:2.8,spreadDeposit:-.6,rateLag:.45,taylorRho:.75,taylorPi:1.5,taylorY:.5,elb:.1,termPremium:.8,e0:.66,psiI:3,psiT:.6,fxAdj:.5,hAnchor:.05,hMomentum:.5,rentVacEl:.35,dwellLag:6,hhSize:2.55,minCapital:10.5,debt0:.35,niip0:-.36,hysteresis:0},Wu={none:{omega:1,lambdaI:1,rateLag:1,uAdjust:1,gLag:1,label:"Controlled experiment: full effect in the first quarter"},simple:{omega:.85,lambdaI:.7,rateLag:.7,uAdjust:.7,gLag:1,label:"Simple lags: most of the effect within a year"},realistic:{omega:.6,lambdaI:.4,rateLag:.3,uAdjust:.5,gLag:.5,label:"Realistic lags: monetary policy takes 1\u20132 years"}},Tm={foundations:{id:"foundations",label:"Foundations",lags:"simple",autonomousRBA:!1,autonomousFiscal:!1,fxFloat:!1,housing:!1,finance:!1,heterogeneity:!1,demographics:!1,regions:!1,politics:!1,hysteresis:!1,supplyShocksHitLRAS:!1,noise:0,randomEvents:!1,automaticStabilisers:!0},policymaker:{id:"policymaker",label:"Policymaker",lags:"realistic",autonomousRBA:!0,autonomousFiscal:!1,fxFloat:!0,housing:!0,finance:"simple",heterogeneity:!1,demographics:!0,regions:!1,politics:"optional",hysteresis:!1,supplyShocksHitLRAS:!0,noise:.6,randomEvents:!0,automaticStabilisers:!0},commonwealth:{id:"commonwealth",label:"Commonwealth",lags:"realistic",autonomousRBA:!0,autonomousFiscal:!1,fxFloat:!0,housing:!0,finance:"full",heterogeneity:!0,demographics:!0,regions:!0,politics:!0,hysteresis:!0,supplyShocksHitLRAS:!0,noise:1,randomEvents:!0,automaticStabilisers:!0}};function Am(i,e={}){let t=Wu[e.lags||i.lags]||Wu.simple,n=structuredClone(Em);n.omega=t.omega,n.lambdaI=t.lambdaI,n.rateLag=t.rateLag,n.uAdjust=t.uAdjust,n.gLag=t.gLag,i.hysteresis&&(n.hysteresis=.03);for(let[s,r]of Object.entries(e.params||{}))s in n&&typeof r==typeof n[s]&&(n[s]=r);return n}var Ht=i=>i/2700,jn=[{id:"health",label:"Healthcare",kind:"purchase",base:Ht(110),importShare:.12,lag:.6,effects:{participation:.002},note:"Hospitals, Medicare and the PBS. Mostly delivered through the states."},{id:"schools",label:"Primary & secondary schools",kind:"purchase",base:Ht(32),importShare:.05,lag:.6,effects:{humanCapital:.9,lagYears:8},note:"Raises human capital very slowly: today's students join the workforce years from now."},{id:"universities",label:"Universities",kind:"purchase",base:Ht(13),importShare:.06,lag:.6,effects:{humanCapital:1.2,lagYears:4,rnd:.3},note:"Raises skills with a 3\u20135 year lag and supports research."},{id:"vocational",label:"Vocational education (TAFE)",kind:"purchase",base:Ht(8),importShare:.05,lag:.6,effects:{humanCapital:1,lagYears:2,structuralU:-.6},note:"Fastest-acting skills programme; can reduce structural unemployment."},{id:"infrastructure",label:"Infrastructure",kind:"invest",base:Ht(22),importShare:.18,lag:.25,effects:{publicCapital:1},note:"Adds to the public capital stock. Slow to roll out; returns depend on project quality."},{id:"transport",label:"Transport",kind:"invest",base:Ht(14),importShare:.2,lag:.3,effects:{publicCapital:1},note:"Roads, rail and ports."},{id:"defence",label:"Defence",kind:"purchase",base:Ht(58),importShare:.45,lag:.5,effects:{},note:"High import content: much procurement is imported, so the domestic multiplier is small."},{id:"rnd",label:"Research & development",kind:"purchase",base:Ht(12),importShare:.1,lag:.5,effects:{rnd:1},note:"Raises productivity growth with diminishing returns."},{id:"industry",label:"Industry subsidies",kind:"purchase",base:Ht(10),importShare:.15,lag:.5,effects:{industry:1},note:"Effects depend on governance: risk of rent-seeking."},{id:"agriculture",label:"Agricultural support",kind:"purchase",base:Ht(3),importShare:.1,lag:.6,effects:{},note:""},{id:"environment",label:"Environmental protection",kind:"purchase",base:Ht(6),importShare:.1,lag:.5,effects:{emissions:-1},note:""},{id:"aid",label:"Foreign aid",kind:"purchase",base:Ht(5),importShare:.95,lag:.7,effects:{},note:"Spent overseas: almost no effect on Australian aggregate demand."},{id:"admin",label:"Public administration",kind:"purchase",base:Ht(32),importShare:.05,lag:.7,effects:{adminCapacity:1},note:"Administrative capacity affects how well other programmes are delivered."},{id:"regional",label:"Regional development",kind:"invest",base:Ht(5),importShare:.12,lag:.3,effects:{publicCapital:.6},note:""},{id:"publicHousing",label:"Public & social housing",kind:"invest",base:Ht(5),importShare:.1,lag:.25,effects:{dwellings:1},note:"Adds dwellings after construction lags."},{id:"childcare",label:"Childcare",kind:"transfer",base:Ht(14),mpc:.85,lag:1,effects:{participation:.06},note:"Raises labour force participation of parents."},{id:"pensions",label:"Age pension",kind:"transfer",base:Ht(62),mpc:.85,lag:1,effects:{ageing:1},note:"Grows automatically as the population ages."},{id:"disability",label:"Disability support (incl. NDIS)",kind:"transfer",base:Ht(60),mpc:.85,lag:1,effects:{},note:""},{id:"family",label:"Family payments & other transfers",kind:"transfer",base:Ht(77),mpc:.85,lag:1,effects:{},note:"Family Tax Benefit, Rent Assistance, carer and parenting payments."}],ui=Object.fromEntries(jn.map(i=>[i.id,i])),Rm=[{from:18200,rate:.16},{from:45e3,rate:.3},{from:135e3,rate:.37},{from:19e4,rate:.45}];function gd(){let i={};for(let e of jn)i[e.id]=e.base;return{cashRate:3.6,rbaMode:"player",regime:"inflation_target",qe:0,forwardGuidance:0,emergencyLiquidity:!1,fxPeg:.66,purchasesAdj:0,transfersAdj:0,taxMode:"average",incomeTax:.235,spend:i,statePurchases:.146,brackets:structuredClone(Rm),taxFreeThreshold:18200,medicareLevy:.02,indexBrackets:!0,companyTax:.3,gst:.1,cgtDiscount:.5,resourceRent:0,carbonPrice:0,landTax:0,stampDutySwitch:0,wealthTax:0,inheritanceTax:0,excise:1,tariff:0,ubRate:1,jobGuarantee:!1,ubi:0,fhbGrant:0,negativeGearing:!0,foreignBuyerBan:!1,planningReform:0,rentCap:!1,serviceabilityBuffer:3,dtiLimit:!1,capitalRequirement:0,nom:260,migrationMix:{skilled:.38,student:.3,family:.17,humanitarian:.07,temporary:.08},studentCap:!1,competition:0,deregulation:0,publicOwnership:0,labourReform:0,minimumWage:0,energyReform:0,automationIncentive:0,pensionAge:67,lab:{confC:0,confB:0,exports:0,importPrice:0,costs:0,productivity:0,labour:0},programmes:{infrastructure:0,training:0,research:0}}}function Vs(i){let e=i.statePurchases+i.purchasesAdj;for(let t of jn)t.kind!=="transfer"&&(e+=i.spend[t.id]);return e+=i.programmes.infrastructure+i.programmes.training+i.programmes.research,e}function Za(i){let e=.0263;for(let t of jn)t.kind==="invest"&&(e+=i.spend[t.id]);return e+=i.programmes.infrastructure,e}function Vc(i){let e=i.transfersAdj;for(let t of jn)t.kind==="transfer"&&(e+=i.spend[t.id]);return e}function yd(i){let e=i.statePurchases+Math.max(0,i.purchasesAdj),t=i.statePurchases*.08+Math.max(0,i.purchasesAdj)*.1;for(let n of jn)n.kind!=="transfer"&&(e+=i.spend[n.id],t+=i.spend[n.id]*n.importShare);return e>0?t/e:.1}var Cm=[.016666666666666666,.025,.008333333333333333,.025,0],Xu=[5e-5,1e-4,38e-5,.0015,.0098],Pm=[0,.68,.845,.68,.14],Im={skilled:{label:"Skilled",age:[.07,.15,.75,.03,0],part:1.05,skill:1.2},student:{label:"International students",age:[0,.75,.25,0,0],part:.6,skill:1,exports:!0},family:{label:"Family",age:[.2,.1,.5,.1,.1],part:.85,skill:.95},humanitarian:{label:"Humanitarian",age:[.25,.25,.45,.04,.01],part:.7,skill:.85},temporary:{label:"Temporary work visas",age:[0,.4,.6,0,0],part:1.15,skill:1}};function Dm(i=27.6){return[.18,.125,.41,.115,.17].map(e=>e*i)}function Lm(i,e,t,n=1.55){let s=i.slice(),r=n*t.fertility*.0171*s[2]/4,a=0,l=s.map((p,y)=>p*(1-Xu[y]));for(let p=0;p<s.length;p++)a+=s[p]*Xu[p];for(let p=0;p<s.length-1;p++){let y=l[p]*Cm[p];l[p]-=y,l[p+1]+=y}l[0]+=r;let o=e.migrationMix||{},c=Object.values(o).reduce((p,y)=>p+y,0)||1,h=e.nom/1e3/4*t.migration;e.studentCap&&(h-=e.nom/1e3/4*(o.student/c)*.4);let u=0,d=0,f=0;for(let[p,y]of Object.entries(o)){let g=Im[p];if(!g)continue;let m=h*y/c*(p==="student"&&e.studentCap?.6:1);g.age.forEach((v,_)=>{l[_]+=m*v}),u+=m*g.skill,d+=m*g.part,g.exports&&(f+=m)}return{cohorts:l,births:r,deaths:a,nom:h,skillMix:h>0?u/h:1,partMix:h>0?d/h:1,students:f}}function xd(i,e=1,t=0,n=67){let s=0,r=[...Pm];return r[2]=Math.min(.93,r[2]*(1+t)),r[3]=Math.min(.85,r[3]*(1+(n-67)*.04)),r[4]=Math.max(.05,r[4]*(1+(n-67)*.08)),i.forEach((a,l)=>{s+=a*r[l]}),s*e}function km(i,e){let t=e/2.55/.97,n=i.idw0/i.costPerDwelling0;return{H:100,R:100,S:t,hMom:.008,Dh:i.Dh0,Cc:100,pipeline:Array(6).fill(n),hFund:100,vacancy:3,approvals:n,H4:[100/1.05,100/1.036,100/1.024,100/1.012],yIdx:1,yG:i.gTrend-.00375+.025/4,capacity:1}}function vd(i,e,t){let n=i-e+4.6;return t.negativeGearing||(n+=.35),n+=(.5-t.cgtDiscount)*.5,n+=t.landTax*.9,Math.max(2.5,n)}function Yu(i,e,t){return i*(e+t)/100}function Nm(i,e,t,n,s,r){let a=i.housing,l=a.R/100/(a.yIdx??1),o=Math.pow(l,-.25),c=e.pop/t.hhSize*o,h=i.pop/t.hhSize*(a.headship??1),u=a.pipeline[0],d=(n.spend.publicHousing-.00185)*e.Ystar/r.costPerDwelling0*.6,f=a.vacancy??3,p=.001+8e-4*Math.max(0,f-2*3),y=a.S*(1-p)+u+Math.max(-.004,d*.25),g=Math.max(.2,(1-c/y)*100),m=a.yIdx??1,v=a.yG??r.gTrend-t.popGrowthQ+t.piTarget/400,_=n.rentCap?.4:1,b=Math.log(100*m)-.06*(g-3)*_,A=v+.1*_*(b-Math.log(a.R))+t.rentVacEl/100*(3-g)*_;n.rentCap&&(A=Math.min(A,e.piE/400+.005));let M=a.R*Math.exp(A),I=e.creditFactor,C=r.Dh0/r.ydAnnualNom0,w=(a.Dh??r.Dh0)/Math.max(1e-9,i.Yd*i.P/100*4),x=r.neutralCash+t.spreadMortgage,T=Yu(w,e.mortgage,n.serviceabilityBuffer),R=Yu(C,x,3),L=Math.pow(I,1.2)*Math.exp(-2*(T-R));n.dtiLimit&&(L*=Math.exp(-2*Math.max(0,w-1.9))),L=Math.max(.3,L);let U=vd(e.mortgage,e.piE,n),N=100*(M/100)*Math.exp(-.12*(U-r.hK))*Math.pow(L,.5)*s.housing;N*=1+n.fhbGrant*.0012,n.foreignBuyerBan&&(N*=.985),N*=1+.004*(n.qe||0);let G=Math.log(a.H),W=t.hAnchor*(Math.log(N)-G)+t.hMomentum*a.hMom+v*(1-t.hMomentum),F=Math.max(-.08,Math.min(.08,W)),J=a.H*Math.exp(F),ae=e.Pe*Math.pow(e.Ystar/e.pop/(r.Y0/r.pop0),.6)*Math.pow(Math.max(.5,i.Idw/(r.idw0*e.Ystar/r.Y0)),.3),ce=Math.min(1,(e.t-(e.planningStart??e.t))/16),ye=(n.planningReform||0)*ce,Ne=J/100/m*Math.exp(.1*ye),be=.12*(1+1.2*ye),oe=c/(1-3/100)*Math.pow(Math.max(.3,Ne),be),$=.8*(a.hhG??Math.max(0,c-h))+.2*(c-h),ie=a.pipeline.length,xe=a.pipeline.reduce((_e,ke)=>_e+ke,0),De=oe+ie*$/(1-3/100)+ie*p*y-y-xe,B=p*y+Math.max(0,$)/(1-3/100),pe=(B+.05*De)*Math.pow(I,.5)*s.confB,Te=Math.max(.2*B,.002,pe)*r.costPerDwelling0*(ae/e.Pe),k=i.Idw+.5*(Math.min(Te,.16*e.Ystar)-i.Idw),ee=k/(r.costPerDwelling0*ae/e.Pe),te=[...a.pipeline.slice(1),ee],Z=J/100/m,Q=(a.hSmooth??Z)+.03*(Z-(a.hSmooth??Z)),le=Math.pow(Z/Q,t.houseWealthEl),de=[...a.H4.slice(1),a.H];return{H:J,R:M,S:y,Cc:ae,hSmooth:Q,hMom:F,pipeline:te,vacancy:g,hFund:N,uc:U,Idw:k,houseTerm:le,approvals:ee,H4:de,Dh:a.Dh,completions:u,yIdx:m,yG:v,capacity:L,hhG:$,headship:o}}function Fm(i,e,t,n,s,r,a){let l=a.HW0*i.H/100*i.S/a.S0,o=n.Yd*t.P/100*4,c=i.yG+(i.S/e.S-1),h=a.ltv0*i.capacity,u=i.Dh*(1-.02)+(.02+c)*h*l,d=u/o*100,f=u*t.mortgage/100/o,p=o/a.ydAnnualNom0/(t.pop/a.pop0),y=Math.log(p)-Math.log(i.yIdx),g=i.yG+.03*y,m=i.yIdx*Math.exp(i.yG+.15*y),v=7.8*(i.H/100)/p,_=100/(1+Math.exp(-(f*100-13)/1.6))*.55,b=28*(i.R/100)/p;return{...i,Dh:u,dsr:f*100,dti:d,priceToIncome:v,mortgageStress:_,rentToIncome:b,housingWealth:l,yIdx:m,yG:g,ltvTarget:h}}function Um(i){return{capital:i.bankCapital0,capRatio:12.5,arrears:.9,risk:.5,fsi:18,Db:i.Db0,deposits:i.deposits0,lossRate:0,calm:12,creditFactor:1,stressSpread:0,insolvency:100,vintage:.5}}function Bm(i,e,t){if(!t)return{creditFactor:1,stressSpread:0};let n=Math.max(0,10.5+e.capitalRequirement-i.capRatio),s=1+.25*(i.risk-.5)-.06*(e.serviceabilityBuffer-3)-(e.dtiLimit?.06:0)-.18*n+.04*(e.deregulation||0);e.emergencyLiquidity&&(s+=.04),s=Math.max(.55,Math.min(1.35,s));let r=-.5*(i.risk-.5)+.02*Math.max(0,i.fsi-30)+.25*n;return e.emergencyLiquidity&&(r*=.5),{creditFactor:s,stressSpread:Math.max(-.4,Math.min(4,r))}}function Om(i,e,t,n,s,r,a,l){let o={...i},c=r.deregulation||0,h=(n?n.Dh:l.Dh0*e.P/100)+i.Db,u=i.Db*(1+.6*(t.I/Math.max(1,e.prevI)-1)+e.piE/400*.8),d=n?n.dsr:11,f=n?Math.max(0,-Math.log(n.H/n.H4[0])*100):0,p=(i.vintage??i.risk)+.06*(i.risk-(i.vintage??i.risk));o.vintage=p;let y=n?Math.max(.5,n.dti/185):1,g=Math.pow(y,2)*(1+3*Math.max(0,p-.5)),m=.6+(.22*Math.max(0,t.u-4)+.35*Math.max(0,d-11)+.06*f+.15*Math.max(0,e.businessRate-8))*g;o.arrears=i.arrears+.35*(m-i.arrears);let v=.3+.025*f;o.lossRate=o.arrears/100*v*.25;let _=.018/4*(1+.15*(i.risk-.5))-.3*Math.max(0,e.stressSpreadApplied)/400,b=h*_*.5-h*o.lossRate,A=h*.42,M=10.5+(r.capitalRequirement||0)+2-1*Math.max(0,c),I=i.capital-M/100*A,C=Math.max(0,b)*(i.capRatio>M?.9:.25)+Math.max(0,I)*.05,w=i.capital+b-C;o.capital=Math.max(.01*A,w),o.capRatio=o.capital/A*100;let x=o.arrears<1.2&&f<2&&t.u<6;o.calm=x?i.calm+1:Math.max(0,i.calm-4);let T=Math.min(.95,.32+.33*(1-Math.exp(-o.calm/24))+.15*Math.max(0,c)+.05*Math.min(0,c))-.08*Math.max(0,o.arrears-1.5);o.risk=i.risk+(a==="full"?.08:.04)*(T-i.risk),o.Db=u,o.deposits=i.deposits+(h-(i.loans??h))*.92+e.deficitNom*.25,o.loans=h;let R=i.loans?(h/i.loans-1)*400:6;o.creditGrowth=R;let L=10+9*Math.max(0,o.arrears-.8)+2.5*Math.pow(Math.max(0,o.arrears-2.5),2)+6*Math.max(0,12-o.capRatio)+1.2*f+2.5*Math.max(0,e.stressSpreadApplied)+.4*Math.max(0,R-9);return o.fsi=Math.max(0,Math.min(100,.5*i.fsi+.5*L)),o.insolvency=i.insolvency*.7+.3*(100+12*Math.max(0,-e.gapLevel)+6*Math.max(0,e.businessRate-7)+8*Math.max(0,o.fsi-30)/10),o}var _d=[];for(let i=0;i<24;i++){let e=(i+.5)/24;_d.push(Gm(e))}function Gm(i){let e=[-39.6968302866538,220.946098424521,-275.928510446969,138.357751867269,-30.6647980661472,2.50662827745924],t=[-54.4760987982241,161.585836858041,-155.698979859887,66.8013118877197,-13.2806815528857],n=[-.00778489400243029,-.322396458041136,-2.40075827716184,-2.54973253934373,4.37466414146497,2.93816398269878],s=[.00778469570904146,.32246712907004,2.445134137143,3.75440866190742],r=.02425,a,l;return i<r?(a=Math.sqrt(-2*Math.log(i)),(((((n[0]*a+n[1])*a+n[2])*a+n[3])*a+n[4])*a+n[5])/((((s[0]*a+s[1])*a+s[2])*a+s[3])*a+1)):i>1-r?(a=Math.sqrt(-2*Math.log(1-i)),-(((((n[0]*a+n[1])*a+n[2])*a+n[3])*a+n[4])*a+n[5])/((((s[0]*a+s[1])*a+s[2])*a+s[3])*a+1)):(a=i-.5,l=a*a,(((((e[0]*l+e[1])*l+e[2])*l+e[3])*l+e[4])*l+e[5])*a/(((((t[0]*l+t[1])*l+t[2])*l+t[3])*l+t[4])*l+1))}var zm=68e3,Hm=.72;function Vm(i,e,t=1){let n=e.taxFreeThreshold*t,s=0,r=e.brackets.map((a,l)=>({from:l===0?Math.max(n,a.from*t):a.from*t,rate:a.rate}));for(let a=0;a<r.length;a++){let l=r[a].from,o=a+1<r.length?r[a+1].from:1/0;i>l&&(s+=(Math.min(i,o)-l)*r[a].rate)}return i>27e3*t&&(s+=i*e.medicareLevy),s}function Yc(i,e=1){let t=i.indexBrackets?e:1,n=0,s=0,r=[];for(let a=0;a<24;a++){let l=zm*e*Math.exp(Hm*_d[a]),o=Vm(l,i,t);n+=l,s+=o,r.push({y:l,t:o,rate:o/l})}return{avg:s/n,bins:r}}function $c(i,e){return i<0?e.phNeg*i:e.phPos*i+e.phConv*i*i}var Un=(i,e,t)=>Math.max(e,Math.min(t,i));function Wm(i,e,t){let n={},s=i.Ystar0;n.Y0=s,n.gTrend=i.gA/(1-i.alpha)+i.popGrowthQ,n.A0=1,n.pop0=27.6,n.cohorts0=Dm(n.pop0),n.LF0=xd(n.cohorts0),n.L0=n.LF0*(1-i.uStar0/100);let r=i.shares.I;n.ibus=r*(1-i.dwellShareOfI),n.idwShare=r*i.dwellShareOfI,n.idw0=n.idwShare*s,n.costPerDwelling0=n.idw0/.045,n.K0=n.ibus*s/(i.delta+n.gTrend);let a=Za(e);n.Kg0=a*s/(i.deltaG+n.gTrend),n.X0=i.shares.X;let l=yd(e),o=Vs(e);n.mu=i.shares.M/(i.importShares.C*i.shares.C+i.importShares.I*r+l*o+i.importShares.X*i.shares.X),n.tradeStateBase=0,n.bracketAvg0=Yc(e,1).avg,n.taxScale=i.tInc/n.bracketAvg0,n.stateTax=Math.max(0,e.statePurchases-e.gst*i.gstCoverage*i.shares.C),n.stateTaxHH=.6*n.stateTax,n.stateTaxBiz=.4*n.stateTax;let c=s,h=i.sL*c,u=c-h,d=e.companyTax*i.tCoEffFactor*u;{let g=gd(),m=g.companyTax*i.tCoEffFactor*u,v=i.tInc*h+.5*i.tInc*i.payout*(u-m-n.stateTaxBiz*c)+m+i.otherTax*c+(g.tariff||0)/100*i.shares.M*c,_=(Vs(g)-g.statePurchases)*c+Vc(g)*s+i.ubShare0*s;n.fedOther=Math.max(0,(v-_)/s-.001)}let f=Vc(e)*s+i.ubShare0*s+n.fedOther*s,p=h*(1-i.tInc)+i.payout*(u-d-n.stateTaxBiz*c)*(1-.5*i.tInc)+f-(i.otherTax+n.stateTaxHH)*c;n.Yd0=p;let y=i.omega+(1-i.omega)/(1+n.gTrend);return n.cA=(i.shares.C*s-i.mpc*p*y)/s,n.rNC=i.rNeutralCash+i.spreadMortgage,n.rNI=i.rNeutralCash+i.spreadBusiness,n.neutralCash=i.rNeutralCash+i.piTarget,n.diff0=n.neutralCash-3.25,n.HW0=11e3,n.ydAnnualNom0=p*4,n.Dh0=1.85*p*4,n.ltv0=n.Dh0/n.HW0,n.S0=n.pop0/i.hhSize/.97,n.hK=vd(i.rNeutralCash+i.piTarget+i.spreadMortgage,i.piTarget,e),n.hRealTrend=g=>Math.exp(.0018*g),n.Db0=1*s*4*.5,n.deposits0=(n.Dh0+n.Db0)*.95,n.bankCapital0=(n.Dh0+n.Db0)*.42*.125,n.debt0=i.debt0*s*4,n.niip0=i.niip0*s*4,n.mixX0=1,n.mixM0=1,n}function bd(i,e,t,n,s){let r=i.ind,a=e.regime,l=r.cpi,o=i.gapEst??i.gap,c=.5*l+.5*(i.piE+$c(o,t)*.5),h;a==="ngdp_level"?h=n.neutralCash+1.2*(i.ngdpGap??0)+.3*(c-t.piTarget):a==="money_growth"?h=i.cash+.25*((r.moneyGrowth??6)-6):a==="fx_peg"?h=s.worldRate+.5+.8*(i.fsi>40?1:0):(h=n.neutralCash+t.taylorPi*(c-t.piTarget)+t.taylorY*o,i.fsi>45&&(h-=.03*(i.fsi-45)));let u=t.taylorRho*i.cash+(1-t.taylorRho)*h;return a!=="money_growth"&&(u=Math.round(u*4)/4),Un(u,t.elb,18)}function kr(i,e,t,n){let s=i.p,r=i.profile,a=i.cal,l=e.t+1,o={t:l,env:n,pol:t,profile:r,p:s,cal:a},c=t.lab||{};if(r.demographics){let oe=Lm(e.cohorts,t,n,e.fertility??1.55);o.cohorts=oe.cohorts,o.births=oe.births,o.deaths=oe.deaths,o.nomQ=oe.nom,o.students=oe.students,o.pop=oe.cohorts.reduce((xe,De)=>xe+De,0);let $=t.spend.childcare/jn.find(xe=>xe.id==="childcare").base-1,ie=(1+.15*(oe.partMix-1)*(oe.nom*4/.26)*.15)*(1-Math.min(.06,(t.ubi||0)/4e5));o.LF=xd(oe.cohorts,ie*(1+(c.labour||0)),.06*$,t.pensionAge),o.skillMix=oe.skillMix}else o.pop=e.pop*(1+s.popGrowthQ),o.cohorts=e.cohorts,o.LF=e.LF*(1+s.popGrowthQ)*(1+(c.labour||0))/(1+(e.labLabour||0)),o.skillMix=1;o.labLabour=c.labour||0;let h=e.HC,u=e.hcPipe.slice(),d=u.shift()||0;u.push(0),h+=d;for(let oe of jn){if(!oe.effects.humanCapital)continue;let $=t.spend[oe.id]/oe.base-1,ie=Math.round(oe.effects.lagYears*4),xe=12e-5*oe.effects.humanCapital*Math.sign($)*Math.log(1+Math.abs($));for(let De=0;De<8;De++)ie+De<u.length&&(u[ie+De]+=xe/8*(1+(i.lecturerHC||0)))}if(t.programmes.training>0){let oe=.0045*Math.log(1+t.programmes.training/.0037);for(let $=0;$<8;$++)u[6+$]+=oe/8/8}r.demographics&&(h+=6e-4*(o.skillMix-1)*Math.min(2,(o.nomQ||0)*4/.26)),o.HC=h,o.hcPipe=u;let f=t.spend.rnd/jn.find(oe=>oe.id==="rnd").base-1+.3*(t.spend.universities/jn.find(oe=>oe.id==="universities").base-1),p=t.programmes.research>0?Math.log(1+t.programmes.research/.0037)*45e-5:0,y=s.gA+35e-5*Math.sign(f)*Math.log(1+Math.abs(f))*(i.spillover??1)+p,g=e.A*(1+y),m=i.reformLevel(e,t);o.reformTarget=m.target,o.reformLevel=e.reformLevel+.06*(m.target-e.reformLevel),o.A=g;let v=r.supplyShocksHitLRAS||n.prodLevel>0?n.prodLevel:0;o.Aeff=g*(1+v)*(1+o.reformLevel)*(1+(c.productivity||0));let _=r.subgameFeedback?i.feedback||{}:null;_&&(o.supplyLoss=Un((n.supplyLoss||0)+(_.supplyLoss||0),0,.5),o.supplyLoss&&(o.Aeff*=1-o.supplyLoss)),o.K=(1-s.delta)*e.K+e.Ibus;let b=i.infraEfficiency(e,t);o.Kg=(1-s.deltaG)*e.Kg+e.Gi*b;let A=e.uStar,M=i.uStarTarget(e,t,n);A+=.05*(M-e.uStarBase),o.uStarBase=e.uStarBase+.05*(M-e.uStarBase),r.hysteresis&&s.hysteresis>0?o.uStarHyst=(e.uStarHyst||0)+s.hysteresis*Math.max(0,e.u-e.uStar-1)-.04*(e.uStarHyst||0):o.uStarHyst=0,o.uStar=Un(o.uStarBase+o.uStarHyst+n.structuralU*0+(e.techU||0),1.5,15),o.techU=(e.techU||0)*.985+n.structuralU;let I=o.LF*(1-o.uStar/100)*o.HC;o.Ystar=a.Y0*(o.Aeff/a.A0)*Math.pow(o.K/a.K0,s.alpha)*Math.pow(I/a.L0,1-s.alpha)*Math.pow(o.Kg/a.Kg0,s.alphaG),o.Ytrend=a.Y0*Math.pow(1+a.gTrend,l),o.xScale=e.Ystar;let C=s.expAnchor*(e.credibility??1);o.piE=e.piE+s.expAdapt*(e.piQ-e.piE)+C*(s.piTarget-e.piE),o.Pe=e.P*(1+o.piE/400),o.N=e.N*(1+(s.piTarget+(s.anchorDrift??.85)*(o.piE-s.piTarget))/400);let w=r.finance?Bm(e.finance,t,r.finance):{creditFactor:1,stressSpread:0};o.creditFactor=w.creditFactor;let x=r.autonomousRBA&&t.rbaMode==="auto";o.cash=x?bd(e,t,s,a,n):Un(t.cashRate,0,25),o.rbaAuto=x;let T=n.spread+w.stressSpread;o.stressSpreadApplied=T;let R=(t.qe||0)*.03;o.mortgage=o.cash+s.spreadMortgage+T*.8+(t.serviceabilityBuffer-3)*0,o.businessRate=o.cash+s.spreadBusiness+T-R,o.depositRate=Math.max(0,o.cash+s.spreadDeposit);let L=(t.forwardGuidance||0)*.35,U=Un(s.rateLag*(1+Math.abs(t.forwardGuidance||0)*.5),0,1);if(o.rEffC=e.rEffC+U*(o.mortgage-o.piE-L-e.rEffC),o.rEffI=e.rEffI+U*(o.businessRate-o.piE-L-e.rEffI),o.Pw=e.Pw*(1+n.worldInfl/400),o.mixX=s.wcExports*n.commodityPrice+(1-s.wcExports),o.mixM=s.energyImportShare*n.energy+(1-s.energyImportShare),o.tot=o.mixX/o.mixM,t.regime==="fx_peg"&&r.fxFloat)o.e=t.fxPeg;else if(r.fxFloat){let oe=o.cash-n.worldRate-a.diff0,$=Math.log(s.e0)+(i.psiI??s.psiI)/100*oe+s.psiT*Math.log(o.tot)-.0015*Math.max(0,(e.fsi||0)-30)-.15*Math.tanh(Math.max(0,(e.ind.debtGDP||35)-80)/250)-.002*(t.qe||0);o.e=Math.exp((1-s.fxAdj)*Math.log(e.e)+s.fxAdj*$+(n.ar.r,0))}else o.e=e.e;o.qBase=o.e/s.e0*(o.Pe/100)/(o.Pw/100)/(e.qNorm??1),o.exportDemand=(.6*n.commodityDemand+.2*n.worldDemand+.2*n.servicesX*n.worldDemand)*(1+(c.exports||0))*(1-.004*Math.max(0,(t.tariff||0)-5)),r.demographics&&o.students!==void 0&&(o.exportDemand*=1+.2*.35*(o.students*4/(.26*.3)-1)*.25),_&&_.X&&(o.exportDemand*=1+Un(_.X,-.2,.2)),o.Pm=o.Pw/100*o.mixM/(o.e/s.e0)*(1+(t.tariff||0)/100)*(1+(c.importPrice||0)),o.Px=o.Pw/100*o.mixX/(o.e/s.e0);let N=Math.log(n.energy/(e.energy||1)),G=Math.log(o.Pm/e.Pm)*400-o.piE,W=n.cost+s.energyCost*400*N+s.passThrough*G+n.costNoise;W+=(t.gst-e.gstRate)*s.gstCoverage*400*.9,W+=((t.carbonPrice||0)-(e.carbonPrice||0))*.012*4,W+=((t.minimumWage||0)-(e.minimumWage||0))*.03*4,W+=((t.excise||1)-(e.excise||1))*s.otherTax*400*.8,W+=(c.costs||0)*400-(e.labCosts||0)*400,o.labCosts=c.costs||0,o.cost=W,o.energy=n.energy,o.prevI=e.I,o.realIncomeGrowthPrev=e.ind.realYdGrowthQ??a.gTrend,o.planningStart=e.planningStart,r.housing?(o.housing=Nm(e,o,s,t,n,a),o.houseTerm=o.housing.houseTerm,o.Idw=o.housing.Idw):o.houseTerm=1;let F=Math.pow((1-t.companyTax)/.7,.8),J=1-.003*Math.max(0,(e.fsi||0)-25)-.02*Math.abs(o.reformLevel-o.reformTarget)*10,ae=n.confB*(1+(c.confB||0)),ce=a.ibus*o.Ystar*ae*(1-s.thetaI*(o.rEffI-a.rNI)/100)*(1+s.accel*e.gap/100)*F*J*Math.pow(o.creditFactor,.3)*(1-.15*Math.max(0,t.wealthTax||0));if(o.Ibus=e.Ibus+s.lambdaI*(Math.max(.2*a.ibus*o.Ystar,ce)-e.Ibus),!r.housing){let oe=a.idwShare*o.Ystar*Math.pow(ae,.5)*(1-s.thetaI*1.2*(o.rEffC-a.rNC)/100)*(1+.5*s.accel*e.gap/100);o.Idw=e.Idw+s.lambdaI*(oe-e.Idw)}_&&_.Idw&&(o.Idw*=1+Un(_.Idw,-.2,.2)),o.I=o.Ibus+o.Idw;let ye=Vs(t),Ne=Za(t);o.gShare=e.gShare+s.gLag*(ye-e.gShare),o.giShare=e.giShare+Math.min(1,s.gLag*.6)*(Ne-e.giShare),o.G=o.gShare*o.Ystar,o.Gi=Math.min(o.G,o.giShare*o.Ystar),o.gImport=yd(t);let be=n.confC*(1+(c.confC||0));return o.rateTermC=1-s.thetaC*(o.rEffC-a.rNC)/100,o.cMult=be*o.rateTermC*o.houseTerm*(1+n.demandNoise),_&&_.C&&(o.cMult*=1+Un(_.C,-.05,.05)),o.YdPrev=e.Yd,t.taxMode==="brackets"?(o.wageIndex=e.wageIndex,o.tInc=Yc(t,o.wageIndex).avg*a.taxScale):o.tInc=t.incomeTax,o.tCoEff=t.companyTax*s.tCoEffFactor,o.otherTaxRate=s.otherTax*(t.excise??1),o.trShare=Vc(t),o.ubBase=s.ubShare0*(t.ubRate??1)/s.uStar0,o.ubiReal=(t.ubi||0)*205e5/1e9/4/(e.P/100),o.lumpTaxes=i.lumpTaxes(e,t),o.mpcEff=i.mpcEffective(e,t,o),o.uPrev=e.u,o.jg=!!t.jobGuarantee,o}function ja(i,e,t){let n=i.p,s=i.cal,r=i.pol,a=i.Ystar,l=(e/a-1)*100,o=i.uStar-n.okun*l,c=i.uPrev+n.uAdjust*(o-i.uPrev),h=0;if(i.jg){let L=n.frictional+.8;c>L&&(h=(c-L)/100*i.LF*1e6*52e3/1e9/4/(t/100)*.9,c=L+(c-L)*.1)}let u=i.qBase*(t/i.Pe),d=i.N/t,f=Math.pow(d,n.epsW),p=s.X0*i.xScale*i.exportDemand*Math.pow(u,-n.etaX),y=i.G+h,g=i.ubBase*a*Math.max(.5,c),m=i.trShare*a+g+i.ubiReal+s.fedOther*a,v=i.mixX/u,_=i.mixM/u,b=n.sL*e,A=i.I,M=.51*a,I=.22*a,C=0,w=0,x=0,T=0,R=0;for(let L=0;L<4;L++){C=(v-1)*p-(_-1)*I;let U=e+C;x=U-b,R=(r.resourceRent||0)*Math.max(0,(i.mixX-1)/u*p*.8),T=i.tCoEff*x+R,w=b*(1-i.tInc)+n.payout*(x-T-s.stateTaxBiz*U)*(1-.5*i.tInc)+m-(i.otherTaxRate+s.stateTaxHH)*U-i.lumpTaxes;let N=s.cA*a+i.mpcEff*(n.omega*w+(1-n.omega)*i.YdPrev);M=i.cMult*f*N,I=s.mu*Math.pow(u,n.etaM)*(n.importShares.C*M+n.importShares.I*A+i.gImport*y+n.importShares.X*p)*(1-.01*(r.tariff||0))}return{C:M,I:A,G:y,Gjg:h,X:p,M:I,Y:M+A+y+p-I,TT:C,Yd:w,Pi:x,Tco:T,rrt:R,TR:m,ub:g,u:c,q:u,tx:v,tm:_,W:b}}function $u(i,e){let t=i.Ystar;for(let n=0;n<60;n++){let s=ja(i,t,e).Y;if(Math.abs(s-t)<1e-8*t){t=s;break}t=s}return t}function Cc(i,e){let t=($c(e,i.p)+i.cost)/400;return i.Pe*(t>-.5?1+t:.5*Math.exp(2*(t+.5)))}function Nr(i){let e=-40,t=30,n=c=>$u(i,Cc(i,c))-i.Ystar*(1+c/100),s=n(e),r=n(t);if(s*r>0){let c=Math.abs(s)<Math.abs(r)?e:t;return{g:c,P:Cc(i,c),Y:i.Ystar*(1+c/100)}}for(let c=0;c<60;c++){let h=.5*(e+t),u=n(h);if(u*s>0?(e=h,s=u):t=h,t-e<1e-9)break}let a=.5*(e+t),l=Cc(i,a),o=$u(i,l);return{g:a,P:l,Y:o}}function qu(i,e,t,n){let s=i.p,r=i.profile,a=i.cal,l=t.pol,o=ja(t,n.Y,n.P),c={t:t.t,P:n.P,Y:o.Y,gap:(o.Y/t.Ystar-1)*100,C:o.C,I:o.I,Ibus:t.Ibus,Idw:t.Idw,G:o.G,Gi:t.Gi,X:o.X,M:o.M,Yd:o.Yd,TT:o.TT,A:t.A,K:t.K,Kg:t.Kg,HC:t.HC,hcPipe:t.hcPipe,LF:t.LF,pop:t.pop,cohorts:t.cohorts,uStar:t.uStar,uStarBase:t.uStarBase,uStarHyst:t.uStarHyst,techU:t.techU,Ystar:t.Ystar,reformLevel:t.reformLevel,piE:t.piE,Pe:t.Pe,N:t.N,cash:t.cash,rEffC:t.rEffC,rEffI:t.rEffI,mortgage:t.mortgage,businessRate:t.businessRate,depositRate:t.depositRate,e:t.e,Pw:t.Pw,Pm:t.Pm,Px:t.Px,energy:t.energy,qNorm:e.qNorm,gShare:t.gShare,giShare:t.giShare,gstRate:l.gst,carbonPrice:l.carbonPrice||0,minimumWage:l.minimumWage||0,excise:l.excise??1,labLabour:t.labLabour,labCosts:t.labCosts,fertility:e.fertility??1.55,planningStart:l.planningReform>0?e.planningStart??t.t:void 0,wageIndex:e.wageIndex,credibility:e.credibility??1,rbaAuto:t.rbaAuto};c.u=Un(o.u,.5,40),c.piQ=(n.P/e.P-1)*400,c.emp=c.LF*(1-c.u/100);let h=n.P/100,u=h*(o.C+o.I+o.G)+h*o.tx*o.X-h*o.tm*o.M;c.nomGDP=u;let d=o.Y+o.TT;c.wageIndex=e.wageIndex*(h*s.sL*o.Y/c.emp/(e.P/100*s.sL*e.Y/e.emp));let f=t.tInc*o.W+.5*t.tInc*s.payout*(o.Pi-o.Tco-a.stateTaxBiz*d),p=o.Tco,y=t.otherTaxRate*d,g=(l.tariff||0)/100*o.M,m=i.emissions(e,t,o),v=(l.carbonPrice||0)*m/1e3/4/h,_=t.lumpTaxes,b=l.gst*s.gstCoverage*o.C,A=Math.max(0,l.publicOwnership||0)*.012*o.Y,M=f+p+y+g+v+_+A,I=o.G-l.statePurchases*t.Ystar*(t.gShare/Vs(l)),C=o.TR,w=e.avgDebtRate+.05*(e.bond10-e.avgDebtRate),x=w/100/4*e.debt,T=M*h,R=(I+C)*h+x;c.revenue=T,c.fedSpending=R,c.interest=x,c.balance=T-R,c.primaryBalance=c.balance+x,c.debt=e.debt-c.balance,c.avgDebtRate=w,c.stateBalance=(b+a.stateTax*d-l.statePurchases*t.Ystar)*h,c.taxBreakdown={income:f*h,company:p*h,other:y*h,tariffs:g*h,carbon:v*h,wealthLand:_*h,gst:b*h,dividends:A*h},c.emissions=m;let L=u+e.nomGDP+(e.nomGDP2??e.nomGDP)+(e.nomGDP3??e.nomGDP);c.nomGDP2=e.nomGDP,c.nomGDP3=e.nomGDP2??e.nomGDP;let U=c.debt/L*100;c.debtWriteOff=0,U>250&&(c.debtWriteOff=c.debt*.45,c.debt-=c.debtWriteOff,U*=.55,c.restructured=!0);let N=.035*Math.max(0,U-60)+.0012*Math.pow(Math.max(0,U-90),2);c.bond10=Un(.5*t.cash+.5*a.neutralCash+s.termPremium+N-(l.qe||0)*.03+.15*(t.piE-s.piTarget),.2,30);let G=h*(o.tx*o.X-o.tm*o.M),W=-(t.env.worldRate+1.2)/100/4*Math.max(0,-e.niip)+t.env.worldRate/100/4*Math.max(0,e.niip);c.tradeBalance=G,c.netPrimaryIncome=W,c.currentAccount=G+W,c.niip=e.niip+c.currentAccount,c.gni=u+W,r.housing?(t.P=n.P,c.housing=Fm(t.housing,e.housing,t,o,s,l,a)):c.housing=e.housing,t.gapLevel=c.gap,t.deficitNom=-c.balance,t.P=n.P,r.finance?c.finance=Om(e.finance,t,{...o,u:c.u},r.housing?c.housing:null,s,l,r.finance,a):c.finance=e.finance,c.fsi=r.finance?c.finance.fsi:0,c.gapEst=c.gap+.6*(e.gapErr??0),c.gapErr=.9*(e.gapErr??0)+.3*i.noiseDraw("gapErr",t.t),c.ngdpPath=(e.ngdpPath??u)*(1+.05/4),c.ngdpGap=(u/c.ngdpPath-1)*100;let F=(n.P/i.priceLag(3)-1)*100;if(r.id!=="foundations"){let J=Math.abs(F-s.piTarget);c.credibility=Un((e.credibility??1)+(J>2?-.03*(J-2):.01),.3,1)}return c.restructured&&(c.credibility=Math.max(.3,(c.credibility??1)*.6)),c.Pm=t.Pm,c.Px=t.Px,c.tot=t.tot,c.d=o,c.ctxCost=t.cost,c.ctxPe=t.Pe,c}function Xm(i){let e=1779033703^i.length;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),3432918353),e=e<<13|e>>>19;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^=e>>>16)>>>0}function Pc(i){i|=0,i=i+2654435769|0;let e=i^i>>>16;return e=Math.imul(e,569420461),e=e^e>>>15,e=Math.imul(e,1935289751),(e^e>>>15)>>>0}var Xa=new Map;function Ym(i){let e=Xa.get(i);return e===void 0&&(e=Xm(i),Xa.size>5e3&&Xa.clear(),Xa.set(i,e)),e}function zs(i,e,t=0,n=0){let s=Pc(i>>>0^Ym(e));return s=Pc(s^Math.imul((t|0)+1663821227,2246822507)),s=Pc(s^Math.imul((n|0)+461845907,3266489909)),s/4294967296}function Bn(i,e,t=0,n=0){let s=Math.max(1e-12,zs(i,e,t,2*n)),r=zs(i,e,t,2*n+1);return Math.sqrt(-2*Math.log(s))*Math.cos(2*Math.PI*r)}var Md=[{id:"global_recession",title:"Global recession",cat:"global",prob:.012,dur:[4,8],mag:[.6,1.4],shape:"hump",effects:{worldDemand:-.06,commodityDemand:-.1,commodityPrice:-.18,confB:-.04,confC:-.015,worldRate:-1.5},headline:["World economy slides into recession","Global downturn deepens as trade volumes slump"],body:"Demand from Australia's trading partners is falling. Exports weaken and businesses delay investment.",teach:"Exports are part of aggregate demand. Weaker world demand shifts AD to the left."},{id:"us_slowdown",title:"United States slowdown",cat:"global",prob:.02,dur:[3,6],mag:[.5,1.2],shape:"hump",effects:{worldDemand:-.025,confB:-.015,worldRate:-.75},headline:["US growth stalls; markets brace for weaker trade"],body:"A slowdown in the world's largest economy weighs on global demand and markets."},{id:"china_stimulus",title:"Chinese infrastructure stimulus",cat:"commodity",prob:.018,dur:[4,10],mag:[.6,1.3],shape:"hump",effects:{commodityDemand:.09,commodityPrice:.2,worldDemand:.01},headline:["Beijing unveils major building programme; iron ore surges"],body:"Chinese demand for steel inputs lifts iron ore and coal prices.",teach:"Higher commodity prices improve Australia's terms of trade, lifting national income and often the Australian dollar."},{id:"china_property_slump",title:"Chinese property slump",cat:"commodity",prob:.016,dur:[6,12],mag:[.6,1.3],shape:"persistent",effects:{commodityDemand:-.1,commodityPrice:-.22,confB:-.01},headline:["Chinese property developers falter; steel demand sinks"],body:"Construction in China slows sharply, cutting demand for Australian iron ore."},{id:"commodity_supercycle",title:"Commodity supercycle",cat:"commodity",prob:.006,dur:[12,24],mag:[.7,1.4],shape:"hump",effects:{commodityDemand:.12,commodityPrice:.45,confB:.02},headline:["Resources boom: commodity prices hit decade highs"],body:"A sustained boom in commodity prices brings a surge of national income and mining investment."},{id:"commodity_collapse",title:"Commodity price collapse",cat:"commodity",prob:.01,dur:[4,10],mag:[.7,1.3],shape:"persistent",effects:{commodityDemand:-.12,commodityPrice:-.35,confB:-.02},headline:["Iron ore price collapses as Chinese demand falters"],body:"Lower Chinese demand reduces Australian commodity exports and mining incomes."},{id:"trade_war",title:"Trade war",cat:"global",prob:.01,dur:[6,14],mag:[.6,1.3],shape:"pulse",effects:{worldDemand:-.03,commodityDemand:-.04,confB:-.03,cost:.4,sectors:{AGR:-.06,MAN:-.03}},headline:["Tariff war escalates between major powers","Trade barriers rise; exporters scramble"],body:"New tariffs disrupt trade flows and raise costs."},{id:"export_bans",title:"Targeted export restrictions on Australian goods",cat:"global",prob:.008,dur:[6,12],mag:[.6,1.2],shape:"pulse",effects:{worldDemand:-.02,sectors:{AGR:-.1,MAN:-.02,EDU:-.04},regions:{WA:-.003,SA:-.004}},headline:["Major partner restricts wine, barley and coal imports from Australia"],body:"Diplomatic tensions lead to targeted trade restrictions."},{id:"asia_boom",title:"Asian growth surge",cat:"global",prob:.015,dur:[6,12],mag:[.5,1.2],shape:"hump",effects:{worldDemand:.03,commodityDemand:.04,servicesX:.05,confB:.01},headline:["India and Southeast Asia power ahead"],body:"Strong growth in the region lifts demand for Australian exports, education and tourism."},{id:"india_trade_deal",title:"Comprehensive trade agreement with India",cat:"global",prob:.006,dur:[8,20],mag:[.6,1.2],shape:"persistent",effects:{worldDemand:.012,servicesX:.03,prod:.001},headline:["Australia\u2013India trade deal enters force"],body:"Tariff cuts expand market access for Australian exporters."},{id:"global_financial_crisis",title:"Global financial crisis",cat:"financial",prob:.004,dur:[6,10],mag:[.7,1.3],shape:"hump",effects:{worldDemand:-.07,commodityDemand:-.1,commodityPrice:-.25,confB:-.08,confC:-.03,spread:1.6,worldRate:-2.5,housing:-.05},headline:["Global credit markets freeze","Banks abroad fail; wholesale funding dries up"],body:"A global banking crisis raises funding costs for Australian banks and crushes confidence."},{id:"eurozone_crisis",title:"European sovereign debt crisis",cat:"financial",prob:.008,dur:[4,8],mag:[.5,1.2],shape:"hump",effects:{worldDemand:-.015,confB:-.02,spread:.5},headline:["European bond markets in turmoil"],body:"Contagion fears ripple through global funding markets."},{id:"emerging_crisis",title:"Emerging-market currency crisis",cat:"financial",prob:.01,dur:[3,6],mag:[.5,1.2],shape:"hump",effects:{worldDemand:-.012,commodityPrice:-.06,spread:.3},headline:["Capital flees emerging markets"],body:"Currency crises in emerging economies hit regional demand."},{id:"world_rates_up",title:"Global interest rates surge",cat:"financial",prob:.012,dur:[6,12],mag:[.6,1.3],shape:"persistent",effects:{worldRate:1.75,confB:-.01},headline:["Global bond yields jump as major central banks tighten"],body:"Higher world interest rates put downward pressure on the Australian dollar."},{id:"world_inflation",title:"Global inflation surge",cat:"global",prob:.008,dur:[6,10],mag:[.6,1.3],shape:"hump",effects:{worldInfl:3.5,cost:.8},headline:["Inflation surges across advanced economies"],body:"Rising import prices push up Australian costs."},{id:"oil_shock",title:"Oil price shock",cat:"energy",prob:.014,dur:[3,8],mag:[.6,1.4],shape:"hump",effects:{energy:.45,confC:-.01,cost:.6},headline:["Oil prices spike after Middle East supply disruption"],body:"Fuel and transport costs rise for households and businesses.",teach:"Higher production costs shift short-run aggregate supply to the left (upwards)."},{id:"energy_crisis",title:"Global energy crisis",cat:"energy",prob:.006,dur:[4,10],mag:[.7,1.4],shape:"persistent",effects:{energy:.8,cost:1.4,confC:-.015,confB:-.01,prod:-.004},headline:["Energy crisis: gas and electricity prices soar"],body:"A global energy crisis raises production costs throughout the economy.",teach:"A cost-push shock raises prices and reduces output at the same time: stagflation."},{id:"shipping_disruption",title:"Shipping disruption",cat:"energy",prob:.014,dur:[2,6],mag:[.5,1.3],shape:"hump",effects:{cost:.9,worldDemand:-.005,sectors:{RET:-.02,WHO:-.03}},headline:["Shipping lanes disrupted; freight rates triple"],body:"Supply chains strain and import prices rise."},{id:"supply_chain_fragmentation",title:"Supply-chain fragmentation",cat:"global",prob:.006,dur:[12,24],mag:[.6,1.2],shape:"persistent",effects:{cost:.3,prod:-.003,sectors:{MAN:.02}},headline:["Firms reshore production as global supply chains splinter"],body:"Less efficient but more resilient supply chains raise costs."},{id:"lng_boom",title:"LNG export boom",cat:"energy",prob:.01,dur:[6,14],mag:[.6,1.2],shape:"hump",effects:{commodityPrice:.1,commodityDemand:.03,regions:{QLD:.004,WA:.006,NT:.008}},headline:["LNG prices soar on Asian demand"],body:"Gas exporters enjoy windfall revenues."},{id:"lithium_boom",title:"Lithium and critical minerals boom",cat:"commodity",prob:.01,dur:[6,12],mag:[.6,1.3],shape:"hump",effects:{commodityPrice:.06,commodityDemand:.03,confB:.01,regions:{WA:.008}},headline:["Battery-metal rush lifts Western Australia"],body:"Global electrification lifts demand for lithium, nickel and rare earths."},{id:"gold_rally",title:"Gold price rally",cat:"commodity",prob:.012,dur:[3,8],mag:[.6,1.2],shape:"hump",effects:{commodityPrice:.04},headline:["Gold hits record as investors seek safety"],body:""},{id:"iron_ore_supply",title:"Rival iron ore supply comes online",cat:"commodity",prob:.008,dur:[8,16],mag:[.6,1.2],shape:"persistent",effects:{commodityPrice:-.14,regions:{WA:-.006}},headline:["New African iron ore mine pressures prices"],body:"Additional global supply lowers iron ore prices."},{id:"drought",title:"Severe drought",cat:"climate",prob:.02,dur:[4,10],mag:[.6,1.4],shape:"hump",effects:{cost:.35,worldDemand:-.004,sectors:{AGR:-.22},regions:{NSW:-.002,QLD:-.002,SA:-.003}},headline:["Drought grips the eastern states; farm output plunges"],body:"Crop and livestock output fall; food prices rise."},{id:"floods",title:"Severe flooding",cat:"climate",prob:.022,dur:[1,3],mag:[.6,1.4],shape:"temporary",effects:{cost:.4,confC:-.004,sectors:{AGR:-.06,MIN:-.03,CON:.02},regions:{QLD:-.012,NSW:-.004}},headline:["Floods devastate Queensland and northern NSW"],body:"Flooding disrupts mines, farms and transport. Rebuilding follows."},{id:"bushfires",title:"Catastrophic bushfire season",cat:"climate",prob:.02,dur:[1,3],mag:[.6,1.4],shape:"temporary",effects:{confC:-.006,servicesX:-.04,sectors:{ACC:-.06,AGR:-.04},regions:{NSW:-.006,VIC:-.005}},headline:["Bushfires burn through the summer"],body:"Tourism and regional economies are hit; insurance costs climb."},{id:"cyclone",title:"Major cyclone",cat:"climate",prob:.015,dur:[1,2],mag:[.6,1.4],shape:"temporary",effects:{cost:.15,sectors:{MIN:-.03,ACC:-.03},regions:{QLD:-.008,WA:-.004}},headline:["Cyclone crosses the northern coast"],body:""},{id:"heatwave_grid",title:"Heatwave strains electricity grid",cat:"climate",prob:.015,dur:[1,2],mag:[.5,1.2],shape:"temporary",effects:{energy:.12,cost:.2},headline:["Blackouts as heatwave tests the grid"],body:""},{id:"insurance_retreat",title:"Insurers retreat from climate-exposed regions",cat:"climate",prob:.006,dur:[8,16],mag:[.6,1.2],shape:"persistent",effects:{housing:-.02,confC:-.003,regions:{QLD:-.003}},headline:["Home insurance becomes unaffordable in flood zones"],body:""},{id:"confidence_collapse",title:"Consumer confidence collapse",cat:"domestic",prob:.012,dur:[3,6],mag:[.6,1.4],shape:"hump",effects:{confC:-.03,confB:-.03},headline:["Consumer sentiment plunges to record low"],body:"Households turn cautious and cut spending.",teach:"Falling confidence reduces consumption and investment: aggregate demand shifts left."},{id:"business_optimism",title:"Wave of business optimism",cat:"domestic",prob:.012,dur:[3,6],mag:[.6,1.4],shape:"hump",effects:{confB:.04,confC:.01},headline:["Business confidence soars; capex plans upgraded"],body:""},{id:"wealth_boom",title:"Share market boom",cat:"domestic",prob:.012,dur:[3,8],mag:[.6,1.2],shape:"hump",effects:{confC:.012,confB:.015},headline:["ASX 200 breaks records"],body:""},{id:"share_crash",title:"Share market crash",cat:"financial",prob:.012,dur:[2,5],mag:[.6,1.4],shape:"temporary",effects:{confC:-.018,confB:-.03,spread:.3},headline:["ASX plunges in worst week in a decade"],body:""},{id:"student_exodus",title:"International student exodus",cat:"demographic",prob:.008,dur:[6,12],mag:[.6,1.3],shape:"persistent",effects:{servicesX:-.18,housing:-.02,migration:-.25,sectors:{EDU:-.1,ACC:-.03,RET:-.01},regions:{VIC:-.004,NSW:-.003}},headline:["International student numbers fall sharply"],body:"Universities, rental markets, retail and hospitality lose demand."},{id:"tourism_surge",title:"Tourism surge",cat:"domestic",prob:.012,dur:[4,8],mag:[.6,1.2],shape:"hump",effects:{servicesX:.08,sectors:{ACC:.04,ART:.03},regions:{QLD:.003,TAS:.004,NT:.003}},headline:["International visitors return in record numbers"],body:""},{id:"pandemic",title:"Pandemic",cat:"domestic",prob:.003,dur:[4,8],mag:[.7,1.3],shape:"hump",effects:{confC:-.07,confB:-.08,servicesX:-.5,cost:.6,prod:-.004,migration:-.9,sectors:{ACC:-.35,ART:-.3,TRN:-.1,EDU:-.08,HEA:.04}},headline:["Pandemic declared; borders close"],body:"Lockdowns and border closures disrupt both demand and supply."},{id:"construction_insolvency",title:"Wave of builder insolvencies",cat:"domestic",prob:.01,dur:[3,6],mag:[.6,1.3],shape:"hump",effects:{housing:-.01,confB:-.01,cost:.15,sectors:{CON:-.05}},headline:["Major home builders collapse as costs bite"],body:""},{id:"skills_shortage",title:"Acute skills shortage",cat:"domestic",prob:.012,dur:[4,10],mag:[.6,1.2],shape:"hump",effects:{cost:.4,prod:-.001},headline:["Employers report worst skills shortage in decades"],body:"Businesses struggle to fill vacancies, pushing up wages and costs."},{id:"strikes",title:"Wave of industrial action",cat:"political",prob:.01,dur:[1,3],mag:[.5,1.2],shape:"temporary",effects:{cost:.3,confB:-.01,sectors:{TRN:-.03,CON:-.02}},headline:["Unions walk off the job across ports and construction"],body:""},{id:"political_scandal",title:"Political scandal",cat:"political",prob:.02,dur:[1,4],mag:[.5,1.5],shape:"temporary",effects:{confB:-.004,approval:-6},headline:["Ministerial scandal rocks the government"],body:"The scandal damages public trust in the government."},{id:"productivity_slowdown",title:"Productivity slowdown",cat:"technology",prob:.008,dur:[8,20],mag:[.6,1.2],shape:"persistent",effects:{prod:-.008},headline:["Productivity Commission warns of stagnating productivity"],body:"Output per hour has stopped growing."},{id:"infrastructure_bottleneck",title:"Infrastructure bottlenecks",cat:"domestic",prob:.01,dur:[4,10],mag:[.6,1.2],shape:"hump",effects:{cost:.25,prod:-.002},headline:["Congested ports and roads choke growth"],body:""},{id:"housing_frenzy",title:"Housing market frenzy",cat:"domestic",prob:.012,dur:[4,8],mag:[.6,1.3],shape:"hump",effects:{housing:.05},headline:["Auction clearance rates hit records"],body:"Buyers rush into the property market expecting further gains."},{id:"housing_sentiment_turn",title:"Housing sentiment turns",cat:"domestic",prob:.012,dur:[3,8],mag:[.6,1.3],shape:"hump",effects:{housing:-.05,confC:-.005},headline:["Auction clearance rates slump"],body:""},{id:"migration_surge",title:"Migration surge",cat:"demographic",prob:.01,dur:[4,8],mag:[.6,1.2],shape:"hump",effects:{migration:.35,housing:.02},headline:["Arrivals surge as border processing clears"],body:""},{id:"baby_boom",title:"Birth rate rebound",cat:"demographic",prob:.004,dur:[12,24],mag:[.6,1.2],shape:"persistent",effects:{fertility:.12},headline:["Births rise for a third straight year"],body:""},{id:"ai_revolution",title:"Artificial intelligence revolution",cat:"technology",prob:.006,dur:[12,28],mag:[.6,1.4],shape:"persistent",effects:{prod:.025,confB:.02,structuralU:.4,sectors:{PRO:.04,FIN:.03,ADM:-.04,INF:.05}},headline:["AI systems transform office work"],body:"Productivity rises in services, while some routine jobs disappear.",teach:"A productivity gain shifts LRAS (and SRAS) to the right. Some workers may need retraining: structural unemployment."},{id:"automation_breakthrough",title:"Automation breakthrough",cat:"technology",prob:.008,dur:[8,16],mag:[.6,1.3],shape:"persistent",effects:{prod:.012,structuralU:.3,sectors:{MAN:.03,TRN:.02,WHO:.01}},headline:["Robotics adoption accelerates in factories and warehouses"],body:""},{id:"renewable_breakthrough",title:"Renewable energy breakthrough",cat:"technology",prob:.008,dur:[8,16],mag:[.6,1.3],shape:"persistent",effects:{energy:-.2,prod:.004,sectors:{EGW:.03},regions:{SA:.004,TAS:.003}},headline:["Battery storage costs plunge; cheap renewables flood the grid"],body:""},{id:"manufacturing_renaissance",title:"Manufacturing renaissance",cat:"technology",prob:.005,dur:[12,24],mag:[.6,1.2],shape:"persistent",effects:{prod:.003,confB:.015,sectors:{MAN:.1},regions:{SA:.004,VIC:.003}},headline:["Advanced manufacturing returns to Australian shores"],body:""},{id:"cyber_attack",title:"Major cyber attack",cat:"technology",prob:.012,dur:[1,2],mag:[.5,1.2],shape:"temporary",effects:{confC:-.005,confB:-.008,sectors:{FIN:-.02,INF:-.03}},headline:["Cyber attack takes down payment systems"],body:""}],Ja=Object.fromEntries(Md.map(i=>[i.id,i])),$m=[{id:"recession",title:"Technical recession",test:(i,e)=>e.length>=2&&i.ind.gdpQ<0&&e[e.length-1].gdpQ<0,headline:"Australia enters recession: two consecutive quarters of falling real GDP",teach:"A recession is usually identified by falling real GDP and rising unemployment."},{id:"inflation_breakout",title:"Inflation breaks out of target band",test:i=>i.ind.cpi>3.5,headline:"Inflation surges above the RBA target band"},{id:"unanchored",title:"Inflation expectations become unanchored",test:i=>i.piE>4.25,headline:"Surveys show households now expect high inflation to persist",teach:"When expectations rise, the SRAS curve keeps shifting up even without new shocks."},{id:"deflation",title:"Deflation",test:i=>i.ind.cpi<0,headline:"Prices are now falling: Australia records deflation",teach:"Deflation means the price level is falling. Disinflation only means inflation is lower but still positive."},{id:"housing_bust",title:"Housing market bust",test:i=>i.housing&&i.ind.dwellingPriceYoY<-8,headline:"Dwelling prices in steepest fall on record"},{id:"housing_bubble",title:"Housing bubble warning",test:i=>i.housing&&i.ind.dwellingOvervaluation>25,headline:"RBA warns dwelling prices are well above fundamentals"},{id:"banking_crisis",title:"Banking crisis",test:i=>i.finance&&i.ind.fsi>70,headline:"Bank losses mount; credit markets seize up",teach:"This crisis emerged from accumulated debt and falling asset prices, not from a random event."},{id:"credit_crunch",title:"Credit crunch",test:i=>i.finance&&i.ind.capitalRatio<i.minCapital,headline:"Banks breach capital buffers and ration credit"},{id:"sovereign_stress",title:"Sovereign debt stress",test:i=>i.ind.debtGDP>90&&i.ind.bondYield>7,headline:"Bond investors demand higher yields on Commonwealth debt"},{id:"mortgage_stress",title:"Widespread mortgage stress",test:i=>i.housing&&i.ind.mortgageStress>30,headline:"One in three mortgage holders now in financial stress"}];function qm(i,e,t){if(t>0)return i==="persistent"?Math.pow(.96,t):0;switch(i){case"temporary":return e<.25?.4+2.4*e:Math.max(0,1-(e-.25)/.85);case"persistent":return Math.min(1,.35+e*2);case"pulse":return 1;case"hump":default:return Math.max(.15,Math.sin(Math.PI*Math.min(1,.12+e*.88)))}}var Km=["worldDemand","commodityDemand","commodityPrice","energy","servicesX","confC","confB","housing","migration","fertility"],Zm=class{constructor(i){this.cfg={eventFrequency:1,noise:0,randomEvents:!1,scripted:[],confShock:0,confHalfLife:8,disabledEvents:[],...i},this.cache=[],this.instances=null}_schedule(i){this.instances||(this.instances=[]);let{seed:e,randomEvents:t,eventFrequency:n,disabledEvents:s}=this.cfg,r=this._scheduledTo??-1;for(let a=r+1;a<=i;a++)if(t&&a>=1){for(let l of Md)if(!(s.includes(l.id)||l.cat==="scripted-only")&&zs(e,"evt:"+l.id,a)<l.prob*n){if(this.instances.some(h=>h.id===l.id&&a<h.start+h.dur+2))continue;let o=Math.round(l.dur[0]+zs(e,"dur:"+l.id,a)*(l.dur[1]-l.dur[0])),c=l.mag[0]+zs(e,"mag:"+l.id,a)*(l.mag[1]-l.mag[0]);this.instances.push({id:l.id,start:a,dur:Math.max(1,o),mag:c,scripted:!1})}}this._scheduledTo=Math.max(r,i)}allInstances(i){return this._schedule(i),[...(this.cfg.scripted||[]).map(e=>{let t=Ja[e.id];return{id:e.id,start:e.t,dur:e.dur??(t?Math.round((t.dur[0]+t.dur[1])/2):4),mag:e.mag??1,scripted:!0,custom:e.custom,w0:e.w0}}),...this.instances]}get(i){if(i<0&&(i=0),this.cache[i])return this.cache[i];for(let e=this.cache.length;e<=i;e++)this.cache[e]=this._compute(e,this.cache[e-1]);return this.cache[i]}expected(i,e){let t=this.get(Math.max(0,e));return this._compute(i,t,{knownUpTo:e})}_compute(i,e,t={}){let{seed:n,noise:s}=this.cfg,r=t.knownUpTo??1/0,a=e?{...e.ar}:{w:0,c:0,cp:0,en:0,cc:0,cb:0,inf:0,r:0},l=s>0&&i<=r,o=(u,d)=>l?Bn(n,u,i)*d*s:0;if(i>r)for(let u of Object.keys(a))a[u]*=.9;else a.w=.85*a.w+o("ar:w",.005),a.c=.88*a.c+o("ar:c",.012),a.cp=.9*a.cp+o("ar:cp",.03),a.en=.85*a.en+o("ar:en",.018),a.cc=.7*a.cc+o("ar:cc",.003),a.cb=.7*a.cb+o("ar:cb",.008),a.inf=.8*a.inf+o("ar:inf",.25),a.r=.9*a.r+o("ar:r",.12);let c={t:i,ar:a,worldDemand:1+a.w,commodityDemand:1+a.c,commodityPrice:Math.exp(a.cp),energy:Math.exp(a.en),servicesX:1,confC:1+a.cc,confB:1+a.cb,housing:1,migration:1,fertility:1,worldInfl:2.5+a.inf,worldRate:3.25+a.r,cost:0,prod:0,prodLevel:0,spread:0,structuralU:0,approval:0,demandNoise:l?Bn(n,"noise:d",i)*.0025*s:0,costNoise:l?Bn(n,"noise:s",i)*.25*s:0,sectors:{},regions:{},active:[]};if(this.cfg.confShock){let u=Math.pow(.5,i/Math.max(1,this.cfg.confHalfLife));c.confC+=this.cfg.confShock*.45*u,c.confB+=this.cfg.confShock*1.6*u}let h=this.allInstances(Math.min(i,r));for(let u of h){if(u.start>i||u.start>r)continue;let d=u.custom||Ja[u.id];if(!d)continue;let f=i-u.start,p=f-u.dur+1,y=Math.min(1,f/Math.max(1,u.dur)),g=qm(d.shape,y,p>0?p:0);if(d.effects.prod&&(c.prodLevel+=d.effects.prod*u.mag*Math.min(1,(f+1)/u.dur)),g<=1e-4)continue;let m=u.mag*g*(f===0&&u.w0!==void 0?u.w0:1);p<=0&&c.active.push({id:u.id,title:d.title,start:u.start,dur:u.dur,mag:u.mag,scripted:u.scripted,started:f===0});let v=d.effects;for(let _ of Km)v[_]&&(c[_]*=1+v[_]*m);if(v.cost&&(c.cost+=v.cost*m*(d.shape==="persistent"&&p>0?0:1)),v.spread&&(c.spread+=v.spread*m),v.supplyLoss&&(c.supplyLoss=(c.supplyLoss||0)+v.supplyLoss*m),v.worldRate&&(c.worldRate+=v.worldRate*m),v.worldInfl&&(c.worldInfl+=v.worldInfl*m),v.structuralU&&(c.structuralU+=v.structuralU*u.mag/u.dur*(p<=0?1:0)),v.approval&&f===0&&(c.approval+=v.approval*u.mag),v.sectors)for(let[_,b]of Object.entries(v.sectors))c.sectors[_]=(c.sectors[_]||0)+b*m;if(v.regions)for(let[_,b]of Object.entries(v.regions))c.regions[_]=(c.regions[_]||0)+b*m}return c}inject(i){this.cfg.scripted=[...this.cfg.scripted||[],i];let e=Math.max(0,i.t|0);return this.cache.length>e&&(this.cache.length=e),i}startingAt(i){return this.get(i).active.filter(e=>e.started)}},ci=(i,e,t,n=4)=>{let s=e[e.length-n];return s&&s[t]?(i/s[t]-1)*100:null},Us=(i,e,t)=>{let n=i;for(let s=1;s<=3;s++)n+=e[e.length-s]?.[t]??i;return n};function jm(i,e,t,n){let s=t.p,r=t.cal,a=i.d||{},l=i.P/100,o={};o.t=i.t,o.P=i.P,o.Yreal=i.Y,o.Ystar=i.Ystar,o.nomGDP=i.nomGDP,o.realGDP=i.Y*4,o.potentialGDP=i.Ystar*4,o.nominalGDP=Us(i.nomGDP,e,"nomGDP"),o.gdpGrowth=ci(i.Y,e,"Yreal")??0;let c=e[e.length-1]?.Yreal??i.Y;o.gdpQ=(i.Y/c-1)*100,o.gdpQAnn=(Math.pow(i.Y/c,4)-1)*100,o.potentialGrowth=ci(i.Ystar,e,"Ystar")??(Math.pow(1+r.gTrend,4)-1)*100,o.outputGap=i.gap,o.consumption=i.C*4,o.investment=i.I*4,o.businessInvestment=i.Ibus*4,o.dwellingInvestment=i.Idw*4,o.government=i.G*4,o.publicInvestment=i.Gi*4,o.governmentConsumption=(i.G-i.Gi)*4,o.exports=i.X*4,o.imports=i.M*4,o.netExports=(i.X-i.M)*4,o.inventories=0,o.cShare=i.C/i.Y*100,o.iShare=i.I/i.Y*100,o.gShare=i.G/i.Y*100,o.xShare=i.X/i.Y*100,o.mShare=i.M/i.Y*100,o.accountingResidual=i.Y-(i.C+i.I+i.G+i.X-i.M),o.pop=i.pop,o.gdpPerCapita=o.nominalGDP*1e9/(i.pop*1e6),o.realGdpPerCapita=o.realGDP*1e9/(i.pop*1e6),o.gni=i.gni*4,o.gdi=(i.Y+i.TT)*4,o.tradingGain=i.TT*4,o.nationalSaving=(i.nomGDP+i.netPrimaryIncome-l*i.C-l*(i.G-i.Gi))/i.nomGDP*100,o.priceLevel=i.P,o.cpi=ci(i.P,e,"P")??i.piQ,o.cpiQAnn=i.piQ;let h=e[e.length-4]?.Pm;o.Pm=i.Pm,o.importPrices=h?(i.Pm/h-1)*100:0,o.underlying=.7*o.cpi+.3*i.piE,o.inflationExpectations=i.piE,o.energyPrice=i.energy*100,o.energyInflation=e[e.length-4]?.energyPrice?(o.energyPrice/e[e.length-4].energyPrice-1)*100+o.cpi:o.cpi,o.deflator=i.nomGDP/i.Y*100,o.termsOfTrade=i.tot*100,o.costPush=i.ctxCost??0,o.unemployment=i.u,o.naturalRate=i.uStar,o.frictional=Math.min(s.frictional,i.uStar),o.structural=Math.max(0,i.uStar-s.frictional),o.cyclical=i.u-i.uStar,o.labourForce=i.LF,o.employment=i.emp,o.participation=i.LF/(i.pop*(1-(i.cohorts?.[0]??.18*i.pop)/i.pop))*100,o.empPop=i.emp/(i.pop-(i.cohorts?.[0]??.18*i.pop))*100,o.underemployment=6.2+.7*(i.u-i.uStar),o.youthUnemployment=2.1*i.u+.3,o.longTermUnemployment=Math.max(.3,.15*i.u+.5*Math.max(0,i.u-i.uStar)),o.vacancies=Math.max(.5,2.4*Math.exp(-(i.u-i.uStar)*.35)),o.skillShortage=Math.max(0,50+12*(i.uStar-i.u)),o.wageIndex=i.wageIndex*100,o.wageGrowth=ci(i.wageIndex,e,"wageIdx")??o.cpi+1,o.wageIdx=i.wageIndex,o.realWageGrowth=o.wageGrowth-o.cpi,o.productivity=i.Y/i.emp,o.productivityGrowth=ci(i.Y/i.emp,e,"productivity")??1,o.unitLabourCost=o.wageGrowth-o.productivityGrowth,o.humanCapital=i.HC*100,o.revenue=Us(i.revenue,e,"revQ"),o.revQ=i.revenue,o.fedSpending=Us(i.fedSpending,e,"spQ"),o.spQ=i.fedSpending,o.budgetBalance=Us(i.balance,e,"balQ"),o.balQ=i.balance,o.budgetGDP=o.budgetBalance/o.nominalGDP*100,o.primaryBalanceGDP=Us(i.primaryBalance,e,"pbQ")/o.nominalGDP*100,o.pbQ=i.primaryBalance,o.debt=i.debt,o.debtGDP=i.debt/o.nominalGDP*100,o.netDebtGDP=o.debtGDP*.62,o.interestCost=i.interest*4,o.interestRevenue=i.interest/Math.max(1,i.revenue)*100,o.bondYield=i.bond10;let u=(ci(i.nomGDP,e,"nomGDP")??5)/100;o.debtStabilisingPB=o.debtGDP*(i.avgDebtRate/100-u)/(1+u),o.fiscalGap=o.debtStabilisingPB-o.primaryBalanceGDP,o.revenueGDP=o.revenue/o.nominalGDP*100,o.spendingGDP=o.fedSpending/o.nominalGDP*100,o.stateBalanceGDP=i.stateBalance*4/o.nominalGDP*100,o.taxIncome=i.taxBreakdown.income*4,o.taxCompany=i.taxBreakdown.company*4,o.taxOther=i.taxBreakdown.other*4,o.taxGST=i.taxBreakdown.gst*4,o.taxCarbon=i.taxBreakdown.carbon*4,o.taxTariff=i.taxBreakdown.tariffs*4,o.taxWealthLand=i.taxBreakdown.wealthLand*4,o.transfers=(a.TR??0)*l*4,o.unemploymentBenefits=(a.ub??0)*l*4,o.cash=i.cash,o.mortgageRate=i.mortgage,o.businessRate=i.businessRate,o.depositRate=i.depositRate,o.realCash=i.cash-i.piE,o.realMortgage=i.mortgage-i.piE,o.effectiveRealRate=i.rEffC,o.yieldCurve=i.bond10-i.cash;let d=i.finance||{};o.loans=d.loans??0,o.creditGrowth=d.creditGrowth??6,o.money=d.deposits??0,o.moneyGrowth=ci(d.deposits??1,e,"money")??6,o.capitalRatio=d.capRatio??12.5,o.arrears=d.arrears??.9,o.fsi=t.profile.finance?d.fsi??0:0,o.riskAppetite=(d.risk??.5)*100,o.insolvencies=d.insolvency??100,o.businessDebt=d.Db??0,o.creditConditions=(n?.creditFactor??1)*100,o.aud=i.e,o.twi=60*i.e/s.e0,o.realExchangeRate=i.e/s.e0*(i.P/100)/(i.Pw/100)*100,o.tradeBalance=i.tradeBalance*4,o.tradeBalanceGDP=o.tradeBalance/o.nominalGDP*100,o.currentAccount=Us(i.currentAccount,e,"caQ"),o.caQ=i.currentAccount,o.currentAccountGDP=o.currentAccount/o.nominalGDP*100,o.niipGDP=i.niip/o.nominalGDP*100,o.commodityPrices=(n?.env?.commodityPrice??1)*100,o.worldGrowth=3.1+((n?.env?.worldDemand??1)-1)*100*.8,o.worldRate=n?.env?.worldRate??3.25,o.fdi=3+4*((n?.env?.confB??1)-1)*10+.3*(o.termsOfTrade-100)/10;let f=i.housing;if(t.profile.housing&&f&&(o.dwellingPrices=f.H,o.dwellingPriceYoY=f.H4?(f.H/f.H4[0]-1)*100:0,o.rents=f.R,o.rentInflation=ci(f.R,e,"rents")??o.cpi,o.vacancyRate=f.vacancy,o.dwellingStock=f.S,o.completions=(f.completions??.045)*4*1e3,o.approvals=(f.approvals??.045)*4*1e3,o.priceToIncome=f.priceToIncome??7.8,o.rentToIncome=f.rentToIncome??28,o.householdDebtIncome=f.dti??185,o.debtServiceRatio=f.dsr??11.5,o.mortgageStress=f.mortgageStress??15,o.housingWealth=f.housingWealth??11e3,o.dwellingOvervaluation=(f.H/f.hFund-1)*100,o.popPerDwelling=i.pop/f.S,o.homeOwnership=Math.max(50,Math.min(75,66-.8*((f.priceToIncome??7.8)-7.8))),o.constructionCosts=f.Cc,o.homelessness=Math.max(20,122*Math.pow(Math.max(.3,3/Math.max(.3,f.vacancy)),.35)*(1+.02*(o.rentToIncome-28)))),i.cohorts){let p=i.cohorts;o.pop0_14=p[0],o.pop15_24=p[1],o.pop25_54=p[2],o.pop55_64=p[3],o.pop65=p[4],o.dependency=(p[0]+p[4])/(p[1]+p[2]+p[3])*100,o.ageingShare=p[4]/i.pop*100}return o.popGrowth=ci(i.pop,e,"pop")??1.5,o.nom=(n?.nomQ??t.p.popGrowthQ*i.pop*.5)*4*1e3,o.realDisposableIncome=i.Yd*4,o.realYdGrowthQ=e.length?i.Yd/(e[e.length-1].ydQ??i.Yd)-1:r.gTrend,o.ydQ=i.Yd,o.ydPerCapita=i.Yd*4*1e9/(i.pop*1e6),o.livingStandards=o.realGdpPerCapita/99e3*100,o.emissions=i.emissions??430,o.privateCapital=Number.isFinite(i.K)&&r.K0?i.K/r.K0*100:100,o.publicCapital=Number.isFinite(i.Kg)&&r.Kg0?i.Kg/r.Kg0*100:100,o.emissionsIntensity=(i.intensity??1)*100,o.misery=i.u+Math.max(0,o.cpi),o.condition=Jm(o),o}function Jm(i){let e=i.gdpGrowth,t=i.cpi,n=i.outputGap;return t>4&&(e<1||n<-.8)?"STAGFLATION":e<0||i.gdpQ<0&&n<-2?"RECESSION":n>1.2&&t>3.2?"OVERHEATING":n<-1.5||e<1.3?"SLOWDOWN":t<1?"LOW INFLATION":n>.8?"BOOM":"STEADY GROWTH"}var Qm=[["gdpGrowth","Real GDP growth","%","National accounts","foundations","Change in real GDP over the past year.","context"],["cpi","Inflation (CPI)","%","Prices","foundations","Change in the consumer price level over the past year.","target"],["unemployment","Unemployment rate","%","Labour market","foundations","Share of the labour force without a job and looking for work.","lower"],["cash","Cash rate target","%","Money & finance","foundations","The interest rate set by the RBA on overnight loans between banks.","context"],["realGDP","Real GDP","$bn/yr","National accounts","foundations","Output measured in constant 2026 prices.","higher"],["potentialGDP","Potential GDP (LRAS)","$bn/yr","National accounts","foundations","Output the economy can sustain without rising inflation.","higher"],["outputGap","Output gap","%","National accounts","foundations","How far real GDP is above (+) or below (\u2212) potential.","zero"],["priceLevel","Price level (index)","index","Prices","foundations","The general level of prices: 100 at the start of the scenario.","context"],["consumption","Household consumption (C)","$bn/yr","National accounts","foundations","","context"],["investment","Private investment (I)","$bn/yr","National accounts","foundations","","context"],["government","Government purchases (G)","$bn/yr","National accounts","foundations","Includes all levels of government. Excludes transfer payments.","context"],["exports","Exports (X)","$bn/yr","International","foundations","","context"],["imports","Imports (M)","$bn/yr","International","foundations","","context"],["netExports","Net exports (X \u2212 M)","$bn/yr","International","foundations","","context"],["mortgageRate","Variable mortgage rate","%","Money & finance","foundations","Set by commercial banks; follows the cash rate plus a margin.","context"],["budgetGDP","Federal budget balance","% GDP","Government","foundations","Surplus (+) or deficit (\u2212) over the past year.","context"],["debtGDP","Gross federal debt","% GDP","Government","foundations","","lower"],["cyclical","Cyclical unemployment","pp","Labour market","foundations","Unemployment caused by weak aggregate demand.","lower"],["naturalRate","Natural rate of unemployment","%","Labour market","foundations","Frictional plus structural unemployment.","lower"],["inflationExpectations","Inflation expectations","%","Prices","foundations","","target"],["aud","Australian dollar","US$","International","foundations","","context"],["realDisposableIncome","Real household disposable income","$bn/yr","Households","foundations","","higher"],["dwellingPrices","Dwelling price index","index","Housing","policymaker","","context"],["dwellingPriceYoY","Dwelling price growth","%","Housing","policymaker","","context"],["householdDebtIncome","Household debt to income","%","Housing","policymaker","","lower"],["gdpQ","Real GDP growth (quarter)","%","National accounts","policymaker","","context"],["gdpQAnn","Real GDP growth (quarter, annualised)","%","National accounts","policymaker","","context"],["cpiQAnn","Inflation (quarter, annualised)","%","Prices","policymaker","","target"],["underlying","Underlying (trimmed mean) inflation","%","Prices","policymaker","","target"],["wageGrowth","Wage growth","%","Labour market","policymaker","","context"],["realWageGrowth","Real wage growth","%","Labour market","policymaker","","higher"],["productivityGrowth","Labour productivity growth","%","Labour market","policymaker","","higher"],["participation","Participation rate","%","Labour market","policymaker","","higher"],["underemployment","Underemployment rate","%","Labour market","policymaker","","lower"],["youthUnemployment","Youth unemployment","%","Labour market","policymaker","","lower"],["revenueGDP","Federal revenue","% GDP","Government","policymaker","","context"],["spendingGDP","Federal spending","% GDP","Government","policymaker","","context"],["bondYield","10-year government bond yield","%","Money & finance","policymaker","","context"],["interestCost","Debt interest payments","$bn/yr","Government","policymaker","","lower"],["debtStabilisingPB","Debt-stabilising primary balance","% GDP","Government","policymaker","","context"],["termsOfTrade","Terms of trade","index","International","policymaker","","context"],["twi","Trade-weighted index","index","International","policymaker","","context"],["currentAccountGDP","Current account balance","% GDP","International","policymaker","","context"],["commodityPrices","Commodity prices (index)","index","International","policymaker","","context"],["rents","Rent index","index","Housing","policymaker","","context"],["rentInflation","Rent inflation","%","Housing","policymaker","","lower"],["vacancyRate","Rental vacancy rate","%","Housing","policymaker","","context"],["priceToIncome","Dwelling price-to-income ratio","x","Housing","policymaker","","lower"],["mortgageStress","Households in mortgage stress","%","Housing","policymaker","","lower"],["completions","Dwelling completions","k/yr","Housing","policymaker","","context"],["creditGrowth","Credit growth","%","Money & finance","policymaker","","context"],["fsi","Financial stress index","0\u2013100","Money & finance","policymaker","","lower"],["popGrowth","Population growth","%","Population","policymaker","","context"],["nom","Net overseas migration","k/yr","Population","policymaker","","context"],["realGdpPerCapita","Real GDP per capita","$","National accounts","policymaker","","higher"],["gdpPerCapita","Nominal GDP per capita","$","National accounts","policymaker","","higher"],["dependency","Dependency ratio","%","Population","policymaker","","context"],["nationalSaving","National saving","% GDP","National accounts","commonwealth","","context"],["gni","Gross national income","$bn/yr","National accounts","commonwealth","","higher"],["tradingGain","Trading gain from terms of trade","$bn/yr","National accounts","commonwealth","","context"],["deflator","GDP deflator","index","Prices","commonwealth","","context"],["importPrices","Import price inflation","%","Prices","commonwealth","","context"],["energyPrice","Energy price index","index","Prices","commonwealth","","context"],["vacancies","Job vacancy rate","%","Labour market","commonwealth","","context"],["longTermUnemployment","Long-term unemployment","%","Labour market","commonwealth","","lower"],["skillShortage","Skills shortage index","index","Labour market","commonwealth","","lower"],["humanCapital","Human capital index","index","Labour market","commonwealth","","higher"],["unitLabourCost","Unit labour cost growth","%","Labour market","commonwealth","","context"],["netDebtGDP","Net federal debt","% GDP","Government","commonwealth","","lower"],["fiscalGap","Fiscal gap","% GDP","Government","commonwealth","Primary balance improvement needed to stabilise debt.","lower"],["stateBalanceGDP","State budgets balance","% GDP","Government","commonwealth","","context"],["realCash","Real cash rate","%","Money & finance","commonwealth","","context"],["yieldCurve","Yield curve slope (10y \u2212 cash)","pp","Money & finance","commonwealth","","context"],["moneyGrowth","Broad money growth","%","Money & finance","commonwealth","","context"],["capitalRatio","Bank capital ratio","%","Money & finance","commonwealth","","higher"],["arrears","Loan arrears","%","Money & finance","commonwealth","","lower"],["riskAppetite","Bank risk appetite","index","Money & finance","commonwealth","","context"],["insolvencies","Business insolvencies (index)","index","Money & finance","commonwealth","","lower"],["niipGDP","Net international investment position","% GDP","International","commonwealth","","context"],["fdi","Foreign direct investment inflow","% GDP","International","commonwealth","","context"],["worldGrowth","World GDP growth","%","International","commonwealth","","context"],["dwellingOvervaluation","Dwelling prices vs fundamentals","%","Housing","commonwealth","","zero"],["homeOwnership","Home ownership rate","%","Housing","commonwealth","","higher"],["homelessness","Homelessness (thousand people)","k","Housing","commonwealth","","lower"],["debtServiceRatio","Household debt-service ratio","%","Housing","commonwealth","","lower"],["ageingShare","Population aged 65+","%","Population","commonwealth","","context"],["emissions","Greenhouse emissions","Mt/yr","Environment","commonwealth","","lower"],["livingStandards","Living standards index","index","Households","commonwealth","","higher"]].map(([i,e,t,n,s,r,a])=>({id:i,label:e,unit:t,cat:n,level:s,desc:r,polarity:a})),dw=Object.fromEntries(Qm.map(i=>[i.id,i])),Ku="commonwealth-save",Zu=1,Ic=[],Wc=(i,e)=>{for(let[t,n]of Object.entries(e||{}))n&&typeof n=="object"&&!Array.isArray(n)&&i[t]&&typeof i[t]=="object"?Wc(i[t],n):i[t]=structuredClone(n);return i},Or=class Fr{static registerExtension(e){Ic.find(t=>t.id===e.id)||Ic.push(e)}constructor(e){this.scenario=structuredClone(e);let t=Tm[e.profile||"foundations"];this.profile={...t,...e.profileOverrides||{}},e.lags&&(this.profile.lags=e.lags),this.seed=(e.seed??20260101)>>>0,this.p=Am(this.profile,{lags:this.profile.lags,params:e.params}),this.policy=Wc(gd(),e.policy||{}),this.profile.autonomousRBA&&!(e.policy&&e.policy.rbaMode)&&(this.policy.rbaMode="auto"),this.profile.id!=="foundations"&&!(e.policy&&e.policy.taxMode)&&(this.policy.taxMode="brackets"),this.pending=null,this.cal=Wm(this.p,this.policy,this.profile),this.exo=new Zm({seed:this.seed,randomEvents:e.randomEvents??this.profile.randomEvents,eventFrequency:e.eventFrequency??.4,noise:e.noise??this.profile.noise,scripted:e.scripted||[],confShock:0,confHalfLife:e.init?.confHalfLife??8,disabledEvents:e.disabledEvents||[]}),this.history=[],this.log=[],this.news=[],this.policyHistory=[],this.flags={},this.extensions=Ic.filter(n=>!n.when||n.when(this.profile)),this._initState()}reformLevel(e,t){let n=this.governance(t),s=.03*t.competition+.022*t.deregulation-.006*Math.max(0,t.deregulation)*Math.max(0,-t.competition)*2;return t.publicOwnership>0&&(s+=.025*t.publicOwnership*(n-.95)*4),t.publicOwnership<0&&(s+=.02*-t.publicOwnership*(t.competition+.1)*1.5),s+=.01*t.labourReform,s+=.003*t.stampDutySwitch,s-=.0015*Math.max(0,(t.tariff||0)-2),s+=.004*(t.automationIncentive||0),t.spend.industry>ui.industry.base&&(s+=.04*(t.spend.industry-ui.industry.base)/.004*(n-.9)),{target:s}}governance(e){let t=e.spend.admin/ui.admin.base;return Math.max(.5,Math.min(1.2,.95+.25*Math.log(t)+(this.state?.institutions??0)))}infraEfficiency(e,t){let n=this.governance(t);return Math.max(.35,Math.min(1.15,.9+.5*(n-.95)-.15*Math.max(0,t.spend.infrastructure/ui.infrastructure.base-1.8)))}uStarTarget(e,t){let n=t.spend.vocational/ui.vocational.base-1,s=(this.scenario.init?.uStar??this.p.uStar0)-.6*Math.sign(n)*Math.log(1+Math.abs(n))*.5;return t.programmes.training>0&&(s-=.35*Math.log(1+t.programmes.training/.0037)),s-=.45*t.labourReform,s+=.025*(t.minimumWage||0),s+=.7*((t.ubRate??1)-1),s}lumpTaxes(e,t){let n=e.P/100,s=e.housing?e.housing.housingWealth??this.cal.HW0:this.cal.HW0*n,r=0;return r+=(t.landTax||0)/100*(s*.6+this.cal.HW0*.25*n)/4,r+=(t.wealthTax||0)/100*(s*1.6)*.3*.7/4,r+=(t.inheritanceTax||0)*s*1.6*.012/4*.6,r-=t.stampDutySwitch*.008*this.cal.Y0*0,r/n}mpcEffective(e,t,n){if(!this.profile.heterogeneity)return this.p.mpc;let s=n.trShare-.079,r=(n.mortgage-(this.cal.neutralCash+this.p.spreadMortgage))/100,a=e.housing?e.housing.dti/185:1;return this.p.mpc+1.2*s-.9*r*a+(e.hhMpcShift||0)}emissions(e,t,n){let s=t.pol,r=Math.max(.15,1-.0045*(s.carbonPrice||0)-.25*(s.energyReform||0)-.08*(s.spend.environment/ui.environment.base-1));return this._intensity=(e.intensity??1)+.03*(r-(e.intensity??1)),430*(n.Y/this.cal.Y0)*this._intensity}noiseDraw(e,t){return this.profile.noise?Bn(this.seed,e,t):0}priceLag(e){let t=this.history;return t[t.length-1-e]?.P??this.state.P}_baseState(){let e=this.p,t=this.cal,n=this.policy,s=t.Y0,r={t:-1,P:100,Pe:100,N:100,piE:e.piTarget,piQ:e.piTarget,Y:s,gap:0,C:e.shares.C*s,Ibus:t.ibus*s,Idw:t.idwShare*s,I:e.shares.I*s,G:Vs(n)*s,Gi:Za(n)*s,X:e.shares.X*s,M:e.shares.M*s,Yd:t.Yd0,TT:0,A:1,K:t.K0,Kg:t.Kg0,HC:1,hcPipe:Array(48).fill(0),LF:t.LF0,pop:t.pop0,cohorts:t.cohorts0,uStar:e.uStar0,uStarBase:e.uStar0,uStarHyst:0,techU:0,reformLevel:0,Ystar:s,u:e.uStar0,emp:t.LF0*(1-e.uStar0/100),cash:this.policy.cashRate,rEffC:this.policy.cashRate+e.spreadMortgage-e.piTarget,rEffI:this.policy.cashRate+e.spreadBusiness-e.piTarget,mortgage:this.policy.cashRate+e.spreadMortgage,businessRate:this.policy.cashRate+e.spreadBusiness,e:e.e0,Pw:100,Pm:1,Px:1,energy:1,qNorm:1,gShare:Vs(n),giShare:Za(n),gstRate:n.gst,carbonPrice:n.carbonPrice,minimumWage:n.minimumWage,excise:n.excise,wageIndex:1,credibility:1,nomGDP:s,debt:t.debt0,avgDebtRate:3.9,bond10:4.3,niip:t.niip0,fsi:15,intensity:1,gapErr:0};return r.housing=km(t,t.pop0),r.housing.housingWealth=t.HW0,r.housing.dti=185,r.housing.dsr=11.5,r.finance=Um(t),r.ind={cpi:e.piTarget,moneyGrowth:6,debtGDP:e.debt0*100},r}_initState(){let e=this.scenario,t=this.p,n=e.init||{},s=n.inflation??t.piTarget,r=n.unemployment??t.uStar0,a=n.uStar??t.uStar0,l=-(r-a)/t.okun,o=n.growth??l*0+(Math.pow(1+this.cal.gTrend,4)-1)*100,c=n.cost??0;n.cash!==void 0&&(this.policy.cashRate=n.cash),n.debtGDP!==void 0&&(this.cal.debt0=n.debtGDP/100*this.cal.Y0*4);let h=0,u=s-$c(l,t)-c,d,f,p;for(let A=0;A<30;A++){d=this._baseState(),d.uStar=a,d.uStarBase=a,d.u=r,d.piE=u,d.piQ=u,d.P=100/(1+s/400),d.N=100/(1+s/400)*Math.pow(1+(n.anchorGap??0)/100,1),d.Pe=d.P,d.gap=l*.85,this.exo.cfg.confShock=h,this.exo.cache=[];let M=this.exo.get(0),I={...M,cost:M.cost+c};d.energy=M.energy,d.Pm=100/100*(this.p.energyImportShare*M.energy+1-this.p.energyImportShare)*(1+(this.policy.tariff||0)/100),d.ind.cpi=s,f=kr(this,d,this.policy,I),p=Nr(f);let C=p.g-l,w=(p.P/d.P-1)*400-s;if(Math.abs(C)<1e-6&&Math.abs(w)<1e-6)break;h-=C/100/1.1,u-=w*.9}this.initCalib={d:h,x:u},this._prevBase=d;let y=this.cal.gTrend,g=((1+l/100)*Math.pow(1+y,4)/(1+o/100)-1)*100,m=f.Ystar;for(let A=8;A>=1;A--){let M=Math.max(0,Math.min(1,(4-A)/4+0)),I=A>=4?g+(A-4)*0:g+(l-g)*(4-A)/4,C=m/Math.pow(1+y,A),w=100/Math.pow(1+s/400,A),x=a-t.okun*I;this.history.push({t:-A,synthetic:!0,P:w,Yreal:C*(1+I/100),Ystar:C,gap:I,u:x,cash:this.policy.cashRate,cpi:s,gdpGrowth:o,nomGDP:C*(1+I/100)*w/100,unemployment:x})}let v=this.exo.get(0),_={...v,cost:v.cost+c};f=kr(this,d,this.policy,_),p=Nr(f);let b=qu(this,d,f,p);b.date=this.dateOf(0),b.ctx=f,this._finishState(d,f,b,!0),this.initialState=this.serializeState(b),this.initialPolicy=structuredClone(this.policy)}dateOf(e){let t=this.scenario.start||{year:2027,q:1},n=t.year*4+(t.q-1)+e;return{year:Math.floor(n/4),q:n%4+1}}dateLabel(e=this.state.t){let t=this.dateOf(e);return["March","June","September","December"][t.q-1]+" quarter "+t.year}_finishState(e,t,n,s=!1){n.date=this.dateOf(n.t),n.ind=jm(n,this.history,this,t),n.housingOn=this.profile.housing,n.financeOn=!!this.profile.finance;for(let r of this.extensions)r.finalize?.(this,e,t,n,s);if(s)for(let r of this.extensions)r.init?.(this,n);this.state=n,this.ctx=t,this.history.push({...n.ind,t:n.t}),this._detectEvents(n,t,s)}_detectEvents(e,t,n){let s=t.env;for(let l of s.active)if(l.started||n&&l.start<=0){let o=Ja[l.id];if(!o)continue;let c=o.headline[Math.floor((this.seed+e.t)%o.headline.length)];this.pushNews({t:e.t,kind:"event",id:l.id,title:o.title,headline:c,body:o.body,teach:o.teach,major:l.mag>1||["global_financial_crisis","pandemic","energy_crisis","global_recession"].includes(l.id)})}if(n)return;e.restructured&&this.pushNews({t:e.t,kind:"endogenous",id:"debt_restructuring",title:"Sovereign debt restructuring",headline:"Commonwealth cannot roll over its debt: bondholders accept a 45% haircut",teach:"When public debt grows faster than the economy for long enough, lenders demand ever-higher interest rates. Eventually the government cannot refinance, and creditors take losses. Credibility, and the exchange rate, suffer.",major:!0}),this.flags.endo=this.flags.endo||{};let r={...e,housing:this.profile.housing,finance:!!this.profile.finance,minCapital:10.5},a=this.history.slice(0,-1);for(let l of $m){let o=!1;try{o=l.test(r,a)}catch{o=!1}let c=this.flags.endo[l.id];o&&!c&&this.pushNews({t:e.t,kind:"endogenous",id:l.id,title:l.title,headline:l.headline,teach:l.teach,major:["banking_crisis","sovereign_stress","recession","housing_bust"].includes(l.id)}),this.flags.endo[l.id]=o}}injectEvent(e){let t=e.t??this.state.t+1;if(t<=this.state.t)throw new Error("injectEvent: quarter "+t+" has already been simulated");let n=structuredClone({...e,t});return this.scenario.scripted=[...this.scenario.scripted||[],n],this.exo.inject(n),n}setFeedback(e){this.feedback=e?{X:0,Idw:0,C:0,supplyLoss:0,...e}:null}pushNews(e){this.news.push(e),this.log.push({t:e.t,type:"news",text:e.headline,id:e.id})}stage(e,t){this.pending=Wc(structuredClone(this.pending||this.policy),e),this.pendingNote=t||this.pendingNote}unstage(){this.pending=null,this.pendingNote=null}get effectivePolicy(){return this.pending||this.policy}preview(e){let t=this.state,n=t.t+1,s=this.profile.id==="foundations"?this.exo.get(n):this.exo.expected(n,t.t),r=kr(this,t,this.policy,s),a=kr(this,t,e||this.effectivePolicy,s),l=Nr(r),o=Nr(a);return{cBase:r,cNew:a,sBase:l,sNew:o}}previewComponents(e=this.preview()){return{before:ja(e.cBase,e.sBase.Y,e.sBase.P),after:ja(e.cNew,e.sNew.Y,e.sNew.P)}}step(){let e=this.state;this.pending&&(this.recordPolicyChange(this.policy,this.pending,this.pendingNote),this.policy=this.pending,this.pending=null,this.pendingNote=null);let t=e.t+1,n=this.exo.get(t),s=kr(this,e,this.policy,n),r=Nr(s),a=qu(this,e,s,r);return a.intensity=this._intensity??e.intensity,s.rbaAuto&&Math.abs(s.cash-e.cash)>1e-9&&this.log.push({t,type:"rba",text:`RBA ${s.cash>e.cash?"raises":"lowers"} the cash rate to ${s.cash.toFixed(2)}%`}),this._finishState(e,s,a),a}run(e,t){for(let n=0;n<e;n++)this.step(),t?.(this);return this.state}recordPolicyChange(e,t,n){let s=wd(e,t);if(!s.length)return;let r={t:this.state.t+1,date:this.dateLabel(this.state.t+1),changes:s,note:n||null};this.policyHistory.push(r),this.log.push({t:r.t,type:"policy",text:s.map(a=>a.label).join("; "),note:n})}serializeState(e=this.state){let{ctx:t,d:n,...s}=e;return structuredClone(s)}serialize(){return{format:Ku,version:Zu,savedAt:new Date().toISOString(),scenario:this.scenario,seed:this.seed,policy:this.policy,pending:this.pending,pendingNote:this.pendingNote||null,state:this.serializeState(),history:this.history,log:this.log,news:this.news,policyHistory:this.policyHistory,flags:this.flags,paramsOverride:this.scenario.params||{},...this.feedback?{feedback:this.feedback}:{}}}static deserialize(e){if(!e||e.format!==Ku)throw new Error("Not a COMMONWEALTH save file.");if(e.version>Zu)throw new Error("This save was made by a newer version of the game.");let t=new Fr(e.scenario);return t.policy=e.policy,t.pending=e.pending||null,t.pendingNote=e.pendingNote||null,t.history=e.history,t.log=e.log||[],t.news=e.news||[],t.policyHistory=e.policyHistory||[],t.flags=e.flags||{},t.state=e.state,e.feedback&&(t.feedback=e.feedback),t.ctx=null,t.exo.get(t.state.t+1),t}clone(){return Fr.deserialize(structuredClone(this.serialize()))}reset(){let e=new Fr(this.scenario);Object.assign(this,e)}forecast(e=8,t=0,n=["gdpGrowth","cpi","unemployment","cash"]){let s=this._forecastPath(e,null),r=[];for(let l=0;l<t;l++)r.push(this._forecastPath(e,1e3+l));let a={};for(let l of n)a[l]=s.map((o,c)=>{let h=r.map(d=>d[c][l]).sort((d,f)=>d-f);if(!h.length)return null;let u=d=>h[Math.min(h.length-1,Math.max(0,Math.floor(d*(h.length-1))))];return{lo:u(.1),mid:u(.5),hi:u(.9)}});return{central:s,bands:a}}_forecastPath(e,t){let n=structuredClone(this.serialize()),s=Fr.deserialize(n);s.extensions=[];let r=s.exo.get.bind(s.exo),a=this.state.t,l=this;s.exo.get=c=>c<=a?r(c):t===null?l.exo.expected(c,a):e0(l,c,a,t),s.pending&&(s.policy=s.pending,s.pending=null);let o=[];for(let c=0;c<e;c++)s.step(),o.push(s.state.ind);return o}};function e0(i,e,t,n){let s=i.exo.expected(e,t),r=a=>Bn(i.seed+n*7919,a,e);return{...s,demandNoise:r("fc:d")*.004,costNoise:r("fc:s")*.5,confB:s.confB*(1+r("fc:b")*.012),worldDemand:s.worldDemand*(1+r("fc:w")*.008)}}var t0={cashRate:(i,e)=>`Cash rate ${e>i?"raised":"lowered"} from ${i.toFixed(2)}% to ${e.toFixed(2)}%`,purchasesAdj:(i,e)=>`Government purchases ${e>i?"increased":"decreased"} by $${Math.abs((e-i)*2700).toFixed(0)}bn a year`,transfersAdj:(i,e)=>`Transfer payments ${e>i?"increased":"decreased"} by $${Math.abs((e-i)*2700).toFixed(0)}bn a year`,incomeTax:(i,e)=>`Average income tax rate ${e>i?"raised":"cut"} from ${(i*100).toFixed(1)}% to ${(e*100).toFixed(1)}%`,companyTax:(i,e)=>`Company tax ${e>i?"raised":"cut"} to ${(e*100).toFixed(1)}%`,gst:(i,e)=>`GST changed to ${(e*100).toFixed(1)}%`,nom:(i,e)=>`Net overseas migration target set to ${e.toFixed(0)}k a year`,rbaMode:(i,e)=>e==="auto"?"Reserve Bank returned to independent rule-based setting":"Player takes direct control of the cash rate"};function wd(i,e,t=""){let n=[];for(let s of Object.keys(e)){let r=t?t+"."+s:s,a=i?.[s],l=e[s];if(l&&typeof l=="object"&&!Array.isArray(l)){n.push(...wd(a||{},l,r));continue}if(Array.isArray(l)){JSON.stringify(a)!==JSON.stringify(l)&&n.push({key:r,from:a,to:l,label:`${r} changed`});continue}if(typeof l=="number"?Math.abs((a??0)-l)>1e-9:a!==l){let o=t0[s],c;if(o&&typeof a==typeof l)c=o(a,l);else if(r.startsWith("spend.")){let h=ui[s];c=`${h?h.label:s}: $${((a??0)*2700).toFixed(1)}bn \u2192 $${(l*2700).toFixed(1)}bn a year`}else r.startsWith("lab.")?c=`Hypothetical condition (not a policy): ${s} set to ${(l*100).toFixed(1)}%`:c=`${r}: ${ju(a)} \u2192 ${ju(l)}`;n.push({key:r,from:a,to:l,label:c})}}return n}var ju=i=>typeof i=="number"?Math.abs(i)<1&&i!==0?i.toFixed(3):i.toFixed(2):String(i),qc=[["AGR","Agriculture, forestry and fishing",2.6,2.2,.6,.12,.06,.4,.35,.02,0,.03,.6,.8,2.2],["MIN","Mining",12.5,2,.85,.1,.08,.3,.03,.1,0,.02,.85,1.75,4],["MAN","Manufacturing",5.6,6.4,.25,.35,.09,.5,.35,.2,.08,.1,.27,1,1.3],["EGW","Electricity, gas, water and waste services",2.4,1.2,.02,.1,.3,.3,.6,.25,0,.13,.02,1.3,4.5],["CON","Construction",7.5,9,0,.2,.03,1,.03,.37,.45,.15,0,1.05,.5],["WHO","Wholesale trade",3.9,2.6,.1,.25,.02,.5,.45,.2,.05,.05,.25,1.05,.7],["RET","Retail trade",4.4,9,.02,.2,.02,.6,.93,.03,0,.02,.02,.7,.6],["ACC","Accommodation and food services",2.4,6.6,.15,.1,.03,.6,.8,.02,0,.03,.15,.6,.8],["TRN","Transport, postal and warehousing",4.6,5.1,.15,.2,.12,.4,.4,.15,.02,.08,.35,1.05,2],["INF","Information media and telecommunications",2.2,1.5,.05,.15,.02,.3,.55,.25,0,.12,.08,1.2,2],["FIN","Financial and insurance services",8.4,3.8,.04,.05,.005,.5,.6,.2,.1,.05,.05,1.45,.8],["RHR","Rental, hiring and real estate (incl. dwelling ownership)",5.5,1.6,.01,.03,.01,.9,.75,.1,.12,.02,.01,1,8],["PRO","Professional, scientific and technical services",7.4,9,.08,.08,.01,.3,.25,.4,.05,.2,.1,1.25,.4],["ADM","Administrative and support services",3.1,3,.03,.06,.02,.4,.3,.3,.02,.3,.08,.85,.4],["PUB","Public administration and safety",5.3,6.6,0,.07,.015,.05,.02,0,0,.98,0,1.15,1.2],["EDU","Education and training",5,8,.2,.04,.015,.1,.25,0,0,.55,.2,1,.9],["HEA","Health care and social assistance",7.8,15.5,.01,.08,.015,.1,.35,0,0,.64,.01,.9,.6],["ART","Arts and recreation services",.8,1.8,.05,.08,.03,.5,.75,.02,0,.15,.08,.8,1.5],["OTH","Other services",1.6,3.7,.01,.1,.02,.4,.85,.05,0,.08,.02,.75,.6]],n0=qc.reduce((i,e)=>i+e[2],0),i0=qc.reduce((i,e)=>i+e[3],0),bn=qc.map(i=>{let e={C:i[8],Ibus:i[9],Idw:i[10],G:i[11],X:i[12]},t=e.C+e.Ibus+e.Idw+e.G+e.X;for(let n of Object.keys(e))e[n]/=t;return{id:i[0],name:i[1],gva:i[2]/n0,emp:i[3]/i0,exportExposure:i[4],importDependence:i[5],energyIntensity:i[6],interestSensitivity:i[7],fd:e,wageRel:i[13],capitalIntensity:i[14]}}),s0=bn.map(i=>i.id),fw=Object.fromEntries(bn.map(i=>[i.id,i])),eo=[{id:"NSW",name:"New South Wales",capital:"Sydney",pop:8.5,gsp:.31,uOffset:-.2,partRel:.99,housingRel:1.35,rentRel:1.15,wageRel:1.03,lean:0,houseSeats:46,senators:12,amenity:0,netInterstate:-24,nomShare:.355,urbanShare:.66,climate:{heat:.5,flood:.6,bushfire:.7,cyclone:.1,drought:.6,coastal:.5},tilt:{FIN:1.45,PRO:1.25,INF:1.35,RHR:1.15,MIN:.45,AGR:.75,WHO:1.1,TRN:1.05,ACC:1,PUB:.8},subregions:["Greater Sydney","Hunter","Illawarra","Riverina","Central West","North Coast"]},{id:"VIC",name:"Victoria",capital:"Melbourne",pop:7.05,gsp:.225,uOffset:.2,partRel:1,housingRel:.95,rentRel:.95,wageRel:.98,lean:3,houseSeats:38,senators:12,amenity:0,netInterstate:-6,nomShare:.3,urbanShare:.77,climate:{heat:.4,flood:.4,bushfire:.8,cyclone:0,drought:.5,coastal:.4},tilt:{MAN:1.3,EDU:1.25,HEA:1.1,MIN:.12,FIN:1.05,CON:1.15,ART:1.25,WHO:1.15,AGR:1,PUB:.75},subregions:["Greater Melbourne","Geelong","Gippsland","Ballarat & Bendigo","North West"]},{id:"QLD",name:"Queensland",capital:"Brisbane",pop:5.62,gsp:.19,uOffset:.1,partRel:1,housingRel:.95,rentRel:.98,wageRel:.96,lean:-4,houseSeats:30,senators:12,amenity:0,netInterstate:30,nomShare:.165,urbanShare:.5,climate:{heat:.7,flood:.9,bushfire:.4,cyclone:.8,drought:.6,coastal:.7},tilt:{MIN:1.05,ACC:1.3,AGR:1.3,CON:1.15,TRN:1.1,FIN:.6,PRO:.85,INF:.7,ART:1.1},subregions:["Greater Brisbane","Gold Coast","Sunshine Coast","Central Queensland","Far North Queensland"]},{id:"WA",name:"Western Australia",capital:"Perth",pop:3,gsp:.165,uOffset:-.4,partRel:1.04,housingRel:.85,rentRel:.95,wageRel:1.08,lean:0,houseSeats:16,senators:12,amenity:0,netInterstate:4,nomShare:.115,urbanShare:.79,climate:{heat:.7,flood:.2,bushfire:.5,cyclone:.6,drought:.7,coastal:.4},tilt:{MIN:3.3,CON:1,FIN:.45,MAN:.7,PRO:.75,AGR:1,ACC:.7,INF:.5,RHR:.8},subregions:["Greater Perth","Pilbara","Goldfields","South West","Kimberley"]},{id:"SA",name:"South Australia",capital:"Adelaide",pop:1.9,gsp:.057,uOffset:.3,partRel:.96,housingRel:.85,rentRel:.85,wageRel:.93,lean:3,houseSeats:10,senators:12,amenity:0,netInterstate:-2,nomShare:.045,urbanShare:.78,climate:{heat:.8,flood:.2,bushfire:.6,cyclone:0,drought:.8,coastal:.3},tilt:{MAN:1.35,AGR:1.6,HEA:1.25,PUB:1.2,EGW:1.4,MIN:.45,FIN:.6,PRO:.8},subregions:["Greater Adelaide","Iron Triangle","Riverland","Limestone Coast"]},{id:"TAS",name:"Tasmania",capital:"Hobart",pop:.58,gsp:.017,uOffset:.4,partRel:.93,housingRel:.75,rentRel:.8,wageRel:.9,lean:2,houseSeats:5,senators:12,amenity:0,netInterstate:0,nomShare:.008,urbanShare:.45,climate:{heat:.2,flood:.4,bushfire:.6,cyclone:0,drought:.3,coastal:.4},tilt:{AGR:2.6,EGW:2.4,ACC:1.4,HEA:1.3,MIN:.4,FIN:.4,PRO:.5,PUB:1.1},subregions:["Greater Hobart","Launceston & North","North West Coast"]},{id:"ACT",name:"Australian Capital Territory",capital:"Canberra",pop:.48,gsp:.025,uOffset:-.9,partRel:1.06,housingRel:1,rentRel:1.05,wageRel:1.12,lean:12,houseSeats:3,senators:2,amenity:0,netInterstate:0,nomShare:.008,urbanShare:1,climate:{heat:.4,flood:.1,bushfire:.6,cyclone:0,drought:.4,coastal:0},tilt:{PUB:6,PRO:1.3,EDU:1.5,MIN:.01,MAN:.2,AGR:.05,FIN:.45,WHO:.4},subregions:["Canberra"]},{id:"NT",name:"Northern Territory",capital:"Darwin",pop:.26,gsp:.011,uOffset:.2,partRel:1.05,housingRel:.6,rentRel:.9,wageRel:1.02,lean:1,houseSeats:2,senators:2,amenity:0,netInterstate:-2,nomShare:.004,urbanShare:.6,climate:{heat:.9,flood:.5,bushfire:.4,cyclone:.8,drought:.4,coastal:.5},tilt:{MIN:2.6,PUB:2,AGR:.9,CON:1.3,FIN:.25,MAN:.4,PRO:.6},subregions:["Greater Darwin","Katherine & Big Rivers","Central Australia"]}],r0=eo.reduce((i,e)=>i+e.pop,0),a0=eo.reduce((i,e)=>i+e.gsp,0),o0=eo.reduce((i,e)=>i+e.nomShare,0),Nt=eo.map(i=>{let e=i.climate,t=(e.heat+e.flood+e.bushfire+e.cyclone+e.drought+e.coastal)/6;return{...i,popShare:i.pop/r0,gspShare:i.gsp/a0,nomShare:i.nomShare/o0,climateExposure:t}}),Ur=Nt.map(i=>i.id),pw=Object.fromEntries(Nt.map(i=>[i.id,i]));function Sd(i,e,t,n=500,s=1e-13){let r=i.map(o=>o.slice()),a=e.length,l=t.length;for(let o=0;o<n;o++){for(let h=0;h<a;h++){let u=0;for(let f=0;f<l;f++)u+=r[h][f];let d=u>0?e[h]/u:0;for(let f=0;f<l;f++)r[h][f]*=d}let c=0;for(let h=0;h<l;h++){let u=0;for(let f=0;f<a;f++)u+=r[f][h];let d=u>0?t[h]/u:0;for(let f=0;f<a;f++)r[f][h]*=d}for(let h=0;h<a;h++){let u=0;for(let d=0;d<l;d++)u+=r[h][d];c=Math.max(c,Math.abs(u-e[h])/Math.max(1e-12,e[h]))}if(c<s)break}return r}function l0(i){return Nt.map((e,t)=>bn.map(n=>i[t]*n.gva*(e.tilt[n.id]??1)))}var c0=Sd(l0(Nt.map(i=>i.gspShare)),Nt.map(i=>i.gspShare),bn.map(i=>i.gva)),Ed=(()=>{let i=Nt.map(t=>t.popShare*t.partRel*(1-(5+t.uOffset)/100)),e=i.reduce((t,n)=>t+n,0);return i.map(t=>t/e)})(),h0=Nt.map((i,e)=>bn.map(t=>Ed[e]*t.emp*(i.tilt[t.id]??1))),u0=Sd(h0,Ed,bn.map(i=>i.emp)),Ju=c0.map(i=>i.map((e,t)=>e/bn[t].gva)),Qu=u0.map(i=>i.map((e,t)=>e/bn[t].emp)),di=bn.length,hi=Nt.length,ed=.002,td=["C","Ibus","Idw","G","X"],mw=Object.fromEntries(s0.map((i,e)=>[i,e])),Dc=(i,e)=>{let t=i?i.slice(-3):[e,e,e];for(;t.length<3;)t.unshift(e);return t.push(e),t},Lc=(i,e)=>i&&i.length>=4&&i[0]>0?(e/i[0]-1)*100:0;function d0(i,e){let t=i.p;return{base:{C:t.shares.C,Ibus:i.cal.ibus,Idw:i.cal.idwShare,G:e.gShare??.24,X:t.shares.X},energy0:e.energy||1,business0:i.cal.neutralCash+t.spreadBusiness,lfBase:null,amenity:null,wealthW:null}}function f0(i,e,t,n,s,r){let a=t.env||{},l=a.sectors||{},o=n.Y,c={C:n.C,Ibus:n.Ibus,Idw:n.Idw,G:n.G,X:n.X},h={};for(let R of td)h[R]=Math.max(.05,c[R]/o/r.base[R]);let u=Math.log(Math.max(.2,(n.energy||1)/r.energy0)),d=((n.businessRate??r.business0)-r.business0)/100,f=Math.log(Math.max(.2,(a.commodityDemand??1)/(a.worldDemand??1))),p=Math.log(Math.max(.1,a.servicesX??1)),y=t.pol?.tariff||0,g=new Array(di),m=0;for(let R=0;R<di;R++){let L=bn[R],U=0;for(let G of td)U+=L.fd[G]*h[G];let N=U*(1+(l[L.id]||0));N*=Math.exp(-.6*L.energyIntensity*u-1.5*L.interestSensitivity*d),L.id==="MIN"&&(N*=Math.exp(.5*f)),L.id==="EDU"&&(N*=Math.exp(.15*p)),(L.id==="ACC"||L.id==="ART")&&(N*=Math.exp(.12*p)),L.id==="MAN"&&(N*=1+.004*y),g[R]=L.gva*Math.max(.02,N),m+=g[R]}let v=g.map(R=>R/m*o),_=a.commodityPrice??1,b=n.energy||1,A=bn.map(R=>R.id==="MIN"?Math.pow(_,.85):R.id==="AGR"?Math.pow(_,.3):R.id==="EGW"?Math.pow(b,.5):1),M=0;for(let R=0;R<di;R++)M+=v[R]*A[R];let I=s?.empShare,C=new Array(di),w=0;for(let R=0;R<di;R++){let L=bn[R],U=L.emp*Math.pow(v[R]/(L.gva*o),.65);C[R]=I?I[R]+.35*(U-I[R]):U,w+=C[R]}let x=C.map(R=>R/w),T=x.map(R=>R*n.emp);return{va:v,price:A,nomTot:M,empShare:x,empI:T}}function p0(i,e,t,n){let s=e.regions,r=s?.calib||d0(i,n),a=t.env||{},l=a.regions||{},o=n.Y,c=f0(i,e,t,n,s,r),h={};for(let E=0;E<di;E++){let S=bn[E],H=S.id,P=s?.industries?.[H],X=Dc(P?.va4,c.va[E]);h[H]={va:c.va[E]*4,share:c.va[E]/o*100,nomShare:c.va[E]*c.price[E]/c.nomTot*100,emp:c.empI[E],empShare:c.empShare[E]*100,productivity:c.va[E]*4e9/Math.max(1e-6,c.empI[E]*1e6)/1e3,utilisation:c.va[E]/(S.gva*o)*100,growth:Lc(P?.va4,c.va[E]),shock:(a.sectors?.[H]||0)*100,va4:X}}let u=s?Ur.map(E=>s.states[E].pop):Nt.map(E=>E.popShare*(e.pop??n.pop)),d=u.reduce((E,S)=>E+S,0),f=n.pop-d,p=t.nomQ??0,y=f-p,g=e.u??n.u,m=Nt.map((E,S)=>{let H=s?.states[E.id],P=H?H.u-g:E.uOffset,X=H?H.housingCostRel:E.housingRel;return-.25*P-.6*Math.log(X/E.wageRel)}),v=r.amenity;v||(v=Nt.map((E,S)=>E.netInterstate/1e3/4/(ed*u[S])-m[S]),r.amenity=v);let _=m.map((E,S)=>E+v[S]),b=_.reduce((E,S,H)=>E+S*u[H],0)/d,A=_.map((E,S)=>ed*u[S]*(E-b)),M=u.map((E,S)=>Math.max(.01,E+y*E/d+p*Nt[S].nomShare+A[S])),I=M.reduce((E,S)=>E+S,0);for(let E=0;E<hi;E++)M[E]*=n.pop/I;let C=M.map(E=>E/n.pop),w=C.map((E,S)=>E/(r.popShare0?r.popShare0[S]:E));r.popShare0||(r.popShare0=C.slice());let x=Nt.map((E,S)=>(1+(l[E.id]||0))*Math.pow(w[S],.85)),T=Nt.map((E,S)=>Math.pow(1+(l[E.id]||0),.8)*w[S]),R=new Array(hi).fill(0),L=new Array(hi).fill(0),U=Nt.map(()=>new Array(di));for(let E=0;E<di;E++){let S=0,H=0;for(let P=0;P<hi;P++)S+=Ju[P][E]*x[P],H+=Qu[P][E]*T[P];for(let P=0;P<hi;P++){let X=c.va[E]*Ju[P][E]*x[P]/S;U[P][E]=X,R[P]+=X,L[P]+=c.empI[E]*Qu[P][E]*T[P]/H}}let N=r.lfBase;if(!N){let E=0,S=Nt.map(H=>H.uOffset);for(let H=0;H<40;H++){let P=0,X=0;for(let ue=0;ue<hi;ue++){let he=1-(n.u+S[ue]+E)/100;P+=L[ue]/he,X+=L[ue]/(he*he)/100}let q=P-n.LF;if(Math.abs(q)<1e-12*n.LF)break;E-=q/X}N=Nt.map((H,P)=>L[P]/(1-(n.u+S[P]+E)/100)/n.LF/C[P]),r.lfBase=N}let G=N.map((E,S)=>E*C[S]),W=G.reduce((E,S)=>E+S,0),F=G.map(E=>E/W*n.LF),J=n.housing?.H??100,ae=n.housing?.R??100;if(!r.wealthW){let E=Nt.map(H=>H.popShare*H.housingRel),S=E.reduce((H,P)=>H+P,0);r.wealthW=E.map(H=>H/S)}let ce=o/(e.Y||o)-1,ye=n.pop/d-1,Ne=Nt.map((E,S)=>{let H=s?.states[E.id],P=H?.priceRel??1,X=H?R[S]*4/H.gsp-1:0,q=M[S]/u[S]-1;return P*Math.exp(.8*(q-ye)+.15*(X-ce)-.01*Math.log(P)+.5*(l[E.id]||0))}),be=Ne.reduce((E,S,H)=>E+S*r.wealthW[H],0),oe=Ne.map(E=>E/be),$={},ie=n.P/100,xe=n.Yd*4*1e9/(n.pop*1e6);for(let E=0;E<hi;E++){let S=Nt[E],H=S.id,P=s?.states[H],X=(1-L[E]/F[E])*100,q=Dc(P?.gsp4,R[E]),ue=Dc(P?.pop4,M[E]),he=J*oe[E],we=S.housingRel*oe[E];$[H]={gsp:R[E]*4,gspShare:R[E]/o*100,gspGrowth:Lc(P?.gsp4,R[E]),gspPerCapita:R[E]*4e9/(M[E]*1e6),pop:M[E],popShare:C[E]*100,popGrowth:Lc(P?.pop4,M[E]),lf:F[E],emp:L[E],u:X,uGap:X-n.u,netInterstate:A[E]*4*1e3,nom:p*S.nomShare*4*1e3,dwellingPrice:he,priceRel:oe[E],housingCostRel:we,medianPrice:900*(J/100)*we,rentIndex:ae*Math.pow(oe[E],.6),priceToIncome:7.8*(J/100)*we/S.wageRel/(xe*ie/(i.cal.ydAnnualNom0*1e9/(i.cal.pop0*1e6))),climateExposure:S.climateExposure,shock:(l[H]||0)*100,industryVA:U[E].map(Pe=>Pe*4),gsp4:q,pop4:ue}}let De=0,B=0;for(let E=0;E<di;E++)De+=c.va[E],B+=c.empI[E];let pe=0,Te=0,k=0,ee=0,te=0;for(let E=0;E<hi;E++)pe+=R[E],Te+=L[E],k+=M[E],ee+=F[E],te+=F[E]*$[Ur[E]].u;let Z=(E,S)=>Math.abs(E-S)/Math.max(1e-9,Math.abs(S)),Q=Math.max(Z(De,o),Z(B,n.emp),Z(pe,o),Z(Te,n.emp),Z(k,n.pop),Z(ee,n.LF),Z(te/n.LF,n.u));n.regions={states:$,industries:h,residual:Q,calib:r,empShare:c.empShare,synthetic:!0};let le=n.ind;le.miningShare=h.MIN.nomShare,le.manufacturingShare=h.MAN.nomShare,le.servicesShare=["WHO","RET","ACC","TRN","INF","FIN","RHR","PRO","ADM","PUB","EDU","HEA","ART","OTH"].reduce((E,S)=>E+h[S].nomShare,0);let de=o*4e9/(n.pop*1e6),_e=0,ke=-1e9,We=1e9;for(let E=0;E<hi;E++){let S=$[Ur[E]];_e+=C[E]*Math.pow(S.gspPerCapita/de-1,2),ke=Math.max(ke,S.u),We=Math.min(We,S.u)}le.regionalDispersion=Math.sqrt(_e)*100,le.stateUnempSpread=ke-We,le.regionalResidual=Q;for(let E of m0)le["va"+E]=h[E].va;for(let E of Ur)le["u"+E]=$[E].u,le["pop"+E]=$[E].pop}var m0=["AGR","MIN","MAN","EGW","CON","RET","TRN","FIN","ACC","PRO"],g0={id:"regions",when:i=>!!i.regions,finalize(i,e,t,n){p0(i,e,t,n)}},it=20,ls=3,Kt=it*ls;function y0(i){let e=[2.50662823884,-18.61500062529,41.39119773534,-25.44106049637],t=[-8.4736109309,23.08336743743,-21.06224101826,3.13082909833],n=[.3374754822726147,.9761690190917186,.1607979714918209,.0276438810333863,.0038405729373609,.0003951896511919,321767881768e-16,2888167364e-16,3960315187e-16],s=i-.5;if(Math.abs(s)<.42){let l=s*s;return s*(((e[3]*l+e[2])*l+e[1])*l+e[0])/((((t[3]*l+t[2])*l+t[1])*l+t[0])*l+1)}let r=i>.5?1-i:i;r=Math.log(-Math.log(r));let a=n[0]+r*(n[1]+r*(n[2]+r*(n[3]+r*(n[4]+r*(n[5]+r*(n[6]+r*(n[7]+r*n[8])))))));return i<.5?-a:a}var Zt=[];for(let i=0;i<it;i++){let e=(i+.5)/it,t=y0(e),n=.58*Math.exp(-Math.pow((e-.18)/.17,2))+.04,s=.28*Math.exp(-e/.07),r=(1-n)*(.35+1.55*Math.pow(e,.7))*(1-.5*s)+n*.08,a=Math.exp(.42*t)*(.55+.45*Math.pow(e,.25)),l=2.8*Math.exp(-2.8*e)+.3,o=.2+.42*Math.pow(1-e,2)-.16*n+.25*s,c=(1-n)*(.08+.48*Math.pow(e,.6))*(1-s);o=Math.max(.08,o),c=Math.max(.03,c);let h=Math.max(.05,1-o-c),u=o+c+h,d=.02+.42*e*e+.08*n,f=1.55+1.45*e-.45*n-.2*s,p=.15+1.1*n+13*Math.pow(e,4.5),y=1.25*n*(1-.85*e)+.7*(1-n)*Math.exp(-2.6*e)*(f/2.4)+.02,g=.45+2.1*e,m=.25+1.6*n+3.2*e*e,v=Math.min(.97,.95-.5*Math.pow(e,.8)+.04*s);Zt.push({q:i,x:e,z:t,retiree:n,student:s,earners:r,wageRel:a,uExp:l,tenure:[o/u,c/u,h/u],investor:d,hhSize:f,capW:p,trW:y,home:g,depRel:m,mpc:v})}{let i=Zt.reduce((n,s)=>n+s.earners,0),e=Zt.reduce((n,s)=>n+s.earners*s.uExp,0)/i,t=Zt.reduce((n,s)=>n+s.earners*s.wageRel,0)/i;for(let n of Zt)n.uExp/=e,n.wageRel/=t}var Ya=(()=>{let i=Zt.reduce((e,t)=>e+t.capW,0);return Zt.map(e=>e.capW/i)})(),kc=[.4,.8,1.7],nd=[.3,.8,1.5],Nc=[0,1,.12],Fc=[0,1,1],x0=i=>.5*(1+v0(i/Math.SQRT2));function v0(i){let e=i<0?-1:1;i=Math.abs(i);let t=1/(1+.3275911*i),n=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-i*i);return e*n}function id(i,e,t=21){let n=i.length,s=Array.from({length:n},(p,y)=>y).sort((p,y)=>i[p]-i[y]),r=0,a=0;for(let p=0;p<n;p++)r+=e[p],a+=Math.max(0,i[p])*e[p];let l=[0],o=[0],c=0,h=0,u=0;for(let p of s){let y=e[p]/r,g=Math.max(0,i[p])*e[p]/a;u+=y*(2*h+g),c+=y,h+=g,l.push(c),o.push(h)}let d=[],f=0;for(let p=0;p<t;p++){let y=p/(t-1);for(;f<l.length-2&&l[f+1]<y;)f++;let g=(y-l[f])/Math.max(1e-12,l[f+1]-l[f]);d.push(Math.min(1,Math.max(0,o[f]+g*(o[f+1]-o[f]))))}return{gini:1-u,lorenz:d}}var _0=.28;function sd(i,e,t,n){let s=0;for(let r=0;r<e.length;r++)s+=t[r]*x0((Math.log(i)-Math.log(Math.max(1,e[r])))/_0);return s/n}function b0(i,e){let t=i.bins;if(e<=t[0].y)return t[0].rate*Math.max(0,e/t[0].y);for(let n=0;n<t.length-1;n++)if(e<t[n+1].y){let s=(e-t[n].y)/(t[n+1].y-t[n].y);return t[n].rate+s*(t[n+1].rate-t[n].rate)}return t[t.length-1].rate}var Kc=[["renters","Renters"],["mortgagors","Mortgage holders"],["outright","Outright owners"],["retirees","Retirees"],["investors","Property investors"],["low","Low income (bottom 40%)"],["middle","Middle income (middle 40%)"],["high","High income (top 20%)"],["students","Students"],["unemployed","Unemployed households"]],Td={};for(let[i]of Kc){let e=new Array(Kt).fill(0);for(let t=0;t<it;t++){let n=Zt[t];for(let s=0;s<ls;s++){let r=t*ls+s;i==="renters"?e[r]=s===0?1:0:i==="mortgagors"?e[r]=s===1?1:0:i==="outright"?e[r]=s===2?1:0:i==="retirees"?e[r]=Math.min(1,n.retiree*(s===2?1.6:s===1?.35:.7)):i==="investors"?e[r]=s===0?0:Math.min(1,n.investor/(1-n.tenure[0])):i==="low"?e[r]=t<8?1:0:i==="middle"?e[r]=t>=8&&t<16?1:0:i==="high"?e[r]=t>=16?1:0:i==="students"&&(e[r]=Math.min(1,n.student*(s===0?2.2:.4)))}}Td[i]=e}function M0(i,e,t,n){let s=i.p,r=i.cal,a=n.d;if(!a)return;let l=e.households,o=n.P/100,c=n.u,h=t.pol||i.policy,u=a.W,d=a.Pi+a.W,f=t.tInc,p=s.payout*(a.Pi-a.Tco-r.stateTaxBiz*d),y=f*u,g=.5*f*p,m=a.ub,v=t.ubiReal||0,_=a.TR-m-v,b=(t.otherTaxRate+r.stateTaxHH)*d,A=t.lumpTaxes||0,M=(n.housing?.Dh??r.Dh0)/o,I=M*n.mortgage/100/4,C=.5*(n.finance?.deposits??r.deposits0)/o,w=C*(n.depositRate??Math.max(0,n.cash-1))/100/4,x=(n.housing?.housingWealth??r.HW0)/o,T=l?.calib||{Kd0:p,mpc0:null},R=n.Ystar/r.Y0,L=.55*r.HW0*R*Math.pow(Math.max(.2,p/(T.Kd0*R)),.7),U=Yc(h,n.wageIndex??1),N=U.bins.reduce((Y,Ce)=>Y+Ce.y,0)/U.bins.length,G=l?.capShare||Ya,W=n.pop*1e6/s.hhSize,F=new Array(it),J=new Array(it),ae=new Array(it),ce=new Array(it),ye=new Array(it),Ne=new Array(it),be=new Array(it),oe=new Array(it),$=new Array(it),ie=0,xe=0,De=0,B=0,pe=0,Te=0,k=0;for(let Y=0;Y<it;Y++){let Ce=Zt[Y];J[Y]=Math.min(60,c*Ce.uExp),F[Y]=Ce.earners*Ce.wageRel*(1-J[Y]/100),ie+=F[Y],ae[Y]=Ce.earners*J[Y]/100,xe+=ae[Y],ce[Y]=b0(U,N*Ce.wageRel),ye[Y]=Ce.trW,De+=ye[Y],Ne[Y]=Math.max(1,Ce.hhSize-.6*Ce.x),B+=Ne[Y];let Ke=0,tt=0,ct=0;for(let He=0;He<ls;He++)Ke+=Ce.tenure[He]*kc[He],tt+=Ce.tenure[He]*Nc[He],ct+=Ce.tenure[He]*Fc[He];be[Y]=Ce.depRel*Ke,pe+=be[Y],oe[Y]=Ce.home*(tt+.45*Ce.investor),Te+=oe[Y],$[Y]=Ce.home*(ct+.6*Ce.investor),k+=$[Y]}let ee=new Array(it),te=new Array(it),Z=new Array(it),Q=new Array(it),le=new Array(it),de=new Array(it),_e=new Array(it),ke=new Array(it),We=new Array(it),E=new Array(it),S=new Array(it),H=new Array(it),P=new Array(it),X=new Array(it),q=new Array(it),ue=0,he=0,we=p+I-w;for(let Y=0;Y<it;Y++)ee[Y]=u*F[Y]/ie,ue+=ee[Y]*ce[Y],We[Y]=I*oe[Y]/Te,E[Y]=w*be[Y]/pe,Z[Y]=we*G[Y]+E[Y]-We[Y],he+=Math.max(0,Z[Y])*ce[Y],le[Y]=m*ae[Y]/xe+v*Ne[Y]/B+_*ye[Y]/De,S[Y]=x*$[Y]/k,P[Y]=C*be[Y]/pe,X[Y]=M*oe[Y]/Te,H[Y]=L*G[Y],q[Y]=S[Y]+P[Y]+H[Y]-X[Y];let Pe=0,fe=0,Se=new Array(it),Oe=new Array(it);for(let Y=0;Y<it;Y++)Se[Y]=Zt[Y].mpc*Math.max(0,ee[Y]+Z[Y]+le[Y]),Pe+=Se[Y],Oe[Y]=Math.pow(Math.max(0,q[Y]),1.25),fe+=Oe[Y];let Ge=0,Le=0;for(let Y=0;Y<it;Y++)te[Y]=ue>0?y*ee[Y]*ce[Y]/ue:0,Q[Y]=he>0?g*Math.max(0,Z[Y])*ce[Y]/he:0,de[Y]=b*Se[Y]/Pe,_e[Y]=fe>0?A*Oe[Y]/fe:0,ke[Y]=ee[Y]-te[Y]+Z[Y]-Q[Y]+le[Y]-de[Y]-_e[Y],Ge+=ke[Y],Le+=Zt[Y].mpc*Math.max(0,ke[Y]);let Ye=(Ge-n.Yd)/Math.max(1e-9,Math.abs(n.Yd)),V=ke.map((Y,Ce)=>n.C*Zt[Ce].mpc*Math.max(0,Y)/Le),ve=ke.map((Y,Ce)=>Y-V[Ce]),Ae=new Array(it),Fe=0;for(let Y=0;Y<it;Y++)Ae[Y]=Math.max(.3*L*Ya[Y],H[Y]+.2*ve[Y]),Fe+=Ae[Y];let Ee=Ae.map((Y,Ce)=>.97*Y/Fe+.03*Ya[Ce]),me=0,Xe=0,Qe=0,Ct=0;for(let Y=0;Y<it;Y++){let Ce=ke[Y]-Z[Y]+(we*Ya[Y]+E[Y]-We[Y]);me+=Zt[Y].mpc*ke[Y],Qe+=ke[Y],Xe+=Zt[Y].mpc*Ce,Ct+=Ce}n.hhMpcShift=Math.max(-.006,Math.min(.006,.5*(me/Qe-Xe/Ct)));let yt=new Array(Kt),Pn=new Array(Kt),hn=new Array(Kt),Ii=new Array(Kt),Nn=new Array(Kt),ns=new Array(Kt),is=new Array(Kt),Pr=new Array(Kt),ss=new Array(Kt),Ir=new Array(Kt),Fs=31e3*(n.housing?.R??100)/100,Kn=T.thr||(T.thr={dsr:null,rent:null}),Dr=[],Ha=[],Va=new Array(Kt),Di=new Array(Kt),Wa=new Array(Kt);for(let Y=0;Y<it;Y++){let Ce=Zt[Y],Ke=W/it,tt=0,ct=0,He=0,wt=0;for(let ht=0;ht<ls;ht++)tt+=Ce.tenure[ht]*kc[ht],ct+=Ce.tenure[ht]*Nc[ht],He+=Ce.tenure[ht]*nd[ht],wt+=Ce.tenure[ht]*Fc[ht];let pt=(ke[Y]+We[Y]-E[Y])/Ke;for(let ht=0;ht<ls;ht++){let St=Y*ls+ht,Dt=Ke*Ce.tenure[ht],gn=kc[ht]/tt,Pt=ct>0?Nc[ht]/ct:0,xt=pt+E[Y]/Ke*gn-We[Y]/Ke*Pt;yt[St]=Dt,Pn[St]=xt,Ii[St]=Dt*Ce.hhSize;let _t=xt*o*4*1e9;hn[St]=_t/Math.sqrt(Ce.hhSize);let gt=wt>0?S[Y]/Ke*Fc[ht]/wt:0;ns[St]=X[Y]/Ke*Pt,Nn[St]=gt+P[Y]/Ke*gn+H[Y]/Ke*nd[ht]/He-ns[St],is[St]=We[Y]/Ke*Pt,ss[St]=Ce.mpc,Ir[St]=V[Y]/Ke*(xt/Math.max(1e-12,ke[Y]/Ke)),Va[St]=ht,Wa[St]=J[Y],ht===1?(Di[St]=is[St]*1.6/Math.max(1e-12,xt+is[St]),Dr.push([Di[St],Dt])):ht===0?(Di[St]=Fs*(.7+.6*Ce.x)/Math.max(1,_t),Ha.push([Di[St],Dt])):Di[St]=0}}if(Kn.dsr===null){let Y=Ce=>{let Ke=0,tt=0;for(let[ct,He]of Ce)Ke+=ct*He,tt+=He;return Ke/tt};Kn.dsr=Y(Dr),Kn.rent=Y(Ha)}for(let Y=0;Y<Kt;Y++){let Ce=Va[Y],Ke=Di[Y],tt=.03;Ce===1?tt=1/(1+Math.exp(-(Ke-Kn.dsr*1.3)/(Kn.dsr*.15))):Ce===0&&(tt=1/(1+Math.exp(-(Ke-Kn.rent*1.15)/(Kn.rent*.15)))),Pr[Y]=Math.min(1,tt+.6*Wa[Y]/100)}let rs=id(hn,Ii),Lr=id(Nn,yt,11),D=0;for(let Y=0;Y<Kt;Y++)D+=Ii[Y];let K=1e3,se=1e7;for(let Y=0;Y<40;Y++){let Ce=Math.sqrt(K*se);sd(Ce,hn,Ii,D)<.5?K=Ce:se=Ce}let re=Math.sqrt(K*se),j=sd(.5*re,hn,Ii,D)*100,Re=(1-rs.lorenz[18])*100,Ue=rs.lorenz[8]*100,$e=Re/Math.max(1e-9,Ue),ze={},Je=n.Yd/W;for(let[Y,Ce]of Kc){let Ke=0,tt=0,ct=0,He=0,wt=0,pt=0,ht=0,St=0;if(Y==="unemployed")for(let xt=0;xt<it;xt++){let _t=Zt[xt],gt=W/it,en=Math.min(.9,_t.earners*J[xt]/100),In=gt*en,Zn=_t.earners*(1-J[xt]/100)*gt,wm=Zn>0?(ee[xt]-te[xt])/Zn:0,Hu=_t.earners*J[xt]/100*gt,Sm=Hu>0?m*ae[xt]/xe/Hu:0,Vu=Math.max(0,ke[xt]/gt-wm+Sm);Ke+=In,tt+=In*Vu,ct+=In*q[xt]/gt,He+=In*X[xt]/gt,wt+=In*Math.min(.99,_t.mpc+.05),pt+=In*Math.min(1,.35+.6*J[xt]/100),ht+=In*Vu*Math.min(1,_t.mpc+.05),St+=In*We[xt]/gt}else{let xt=Td[Y];for(let _t=0;_t<Kt;_t++){let gt=yt[_t]*xt[_t];gt&&(Ke+=gt,tt+=gt*Pn[_t],ct+=gt*Nn[_t],He+=gt*ns[_t],wt+=gt*ss[_t],pt+=gt*Pr[_t],ht+=gt*Ir[_t],St+=gt*is[_t])}}let Dt=Ke>0?tt/Ke:0,gn=l?.groups?.[Y],Pt=gn?.hist?[...gn.hist.slice(-3),Dt]:[Dt,Dt,Dt,Dt];ze[Y]={label:Ce,share:Ke/W*100,households:Ke/1e6,incomePerHH:Dt*o*4*1e9,realIncomePerHH:Dt*4*1e9,incomeRel:Dt/Je,incomeGrowth:gn?.hist?.length>=4&&gn.hist[0]>0?(Dt/gn.hist[0]-1)*100:0,wealthPerHH:Ke>0?ct/Ke*o*1e9:0,debtPerHH:Ke>0?He/Ke*o*1e9:0,interestBurden:tt>0?St/(tt+St)*100:0,mpc:Ke>0?wt/Ke:0,stress:Ke>0?pt/Ke*100:0,consumptionPerHH:Ke>0?ht/Ke*o*4*1e9:0,hist:Pt}}let et=Zt.map((Y,Ce)=>({q:Ce,yd:ke[Ce]*4,ydPerHH:ke[Ce]/(W/it)*o*4*1e9,wage:ee[Ce]*4,capital:Z[Ce]*4,transfers:le[Ce]*4,taxes:(te[Ce]+Q[Ce]+de[Ce]+_e[Ce])*4,consumption:V[Ce]*4,saving:ve[Ce]*4,netWorthPerHH:q[Ce]/(W/it)*o*1e9,u:J[Ce],mpc:Y.mpc,tenure:Y.tenure}));T.mpc0||(T.mpc0=me/Qe),n.households={bins:et,groups:ze,capShare:Ee,calib:T,gini:rs.gini,wealthGini:Lr.gini,poverty:j,top10:Re,bottom40:Ue,palma:$e,lorenz:rs.lorenz,wealthLorenz:Lr.lorenz,medianEqIncome:re,avgMpc:me/Qe,residual:Ye,flows:{wages:u*4,wageTax:y*4,distributedProfits:p*4,capitalTax:g*4,mortgageInterest:I*4,depositInterest:w*4,transfers:a.TR*4,indirectTax:b*4,wealthTaxes:A*4,disposable:n.Yd*4},synthetic:!0};let qe=n.ind;qe.gini=rs.gini,qe.wealthGini=Lr.gini,qe.poverty=j,qe.top10share=Re,qe.bottom40share=Ue,qe.palma=$e,qe.mortgagorStress=ze.mortgagors.stress,qe.renterStress=ze.renters.stress,qe.householdResidual=Ye}var w0={id:"households",when:i=>!!i.heterogeneity,finalize(i,e,t,n){M0(i,e,t,n)}},gw=Kc.map(([i,e])=>({id:i,label:e})),Qa=[{id:"renters",label:"Renters",weight:.2,bloc:"left"},{id:"mortgagors",label:"Mortgage holders",weight:.18,bloc:"centre"},{id:"retirees",label:"Retirees",weight:.18,bloc:"right"},{id:"investors",label:"Property investors",weight:.07,bloc:"right"},{id:"business",label:"Business",weight:.07,bloc:"right"},{id:"workers",label:"Unions & workers",weight:.15,bloc:"left"},{id:"students",label:"Students",weight:.06,bloc:"left"},{id:"regional",label:"Regional & mining communities",weight:.09,bloc:"right"}],yw=Qa.map(i=>i.id),S0={gov:"Government",opp:"Opposition",left:"Progressive crossbench",other:"Independents & minor parties"},Vt=(i,e,t)=>Math.max(e,Math.min(t,i)),$a=i=>1/(1+Math.exp(-i)),E0=(i,e)=>Vt((i.spend?.[e]??ui[e].base)/ui[e].base-1,-1,3),un=(i,e)=>{let t=E0(i,e);return Math.sign(t)*Math.log(1+Math.abs(t))*1.4},T0=i=>.5*(1+Math.tanh(.7978845608*(i+.044715*i*i*i)));function A0(i){let e=((i.nom??260)-260)/100,t=(i.ubi||0)/1e3;return{renters:[["Rent regulation",i.rentCap?6:0],["Negative gearing removed",i.negativeGearing===!1?3:0],["Public & social housing",4*un(i,"publicHousing")],["Family payments & rent assistance",3*un(i,"family")],["Planning reform",3*(i.planningReform||0)],["Migration levels",-2.5*e],["Universal basic income",.25*t],["Job guarantee",i.jobGuarantee?2:0],["GST rate",-60*((i.gst??.1)-.1)]],mortgagors:[["First home buyer grant",.25*(i.fhbGrant||0)],["Stamp duty replaced by land tax",2*(i.stampDutySwitch||0)],["Land tax",-3*(i.landTax||0)],["Childcare",2.5*un(i,"childcare")],["Schools",1.5*un(i,"schools")],["GST rate",-50*((i.gst??.1)-.1)],["Income tax (average rate)",-40*(i.taxMode==="brackets"?0:(i.incomeTax??.235)-.235)]],retirees:[["Age pension",6*un(i,"pensions")],["Healthcare",3*un(i,"health")],["Inheritance tax",-40*(i.inheritanceTax||0)],["Wealth tax",-3*(i.wealthTax||0)],["Land tax",-4*(i.landTax||0)],["Capital gains discount",8*((i.cgtDiscount??.5)-.5)],["GST rate",-50*((i.gst??.1)-.1)]],investors:[["Negative gearing removed",i.negativeGearing===!1?-10:0],["Capital gains discount",24*((i.cgtDiscount??.5)-.5)],["Land tax",-8*(i.landTax||0)],["Rent regulation",i.rentCap?-6:0],["Wealth tax",-4*(i.wealthTax||0)],["Foreign buyer ban",i.foreignBuyerBan?-2:0],["Planning reform",-1.5*(i.planningReform||0)]],business:[["Company tax",-60*((i.companyTax??.3)-.3)],["Deregulation",5*(i.deregulation||0)],["Competition enforcement",-2.5*(i.competition||0)],["Minimum wage",-.3*(i.minimumWage||0)],["Labour market reform",4*(i.labourReform||0)],["Carbon price",-.06*(i.carbonPrice||0)],["Public ownership",-6*(i.publicOwnership||0)],["Tariffs (input costs)",-.25*(i.tariff||0)],["Resource rent tax",-10*(i.resourceRent||0)],["Industry assistance",2*un(i,"industry")],["Infrastructure",1.5*un(i,"infrastructure")],["Job guarantee (labour competition)",i.jobGuarantee?-3:0],["Wealth tax",-2*(i.wealthTax||0)]],workers:[["Minimum wage",.35*(i.minimumWage||0)],["Labour market reform",-5*(i.labourReform||0)],["Job guarantee",i.jobGuarantee?5:0],["Public ownership",3*(i.publicOwnership||0)],["Deregulation",-3*(i.deregulation||0)],["Tariff protection",.2*Math.min(15,i.tariff||0)],["Unemployment benefits",4*((i.ubRate??1)-1)],["Vocational training",2*un(i,"vocational")],["Migration levels",-1.5*e],["Company tax",15*((i.companyTax??.3)-.3)]],students:[["Universities",4*un(i,"universities")],["Vocational education",2*un(i,"vocational")],["Rent regulation",i.rentCap?3:0],["Universal basic income",.3*t],["Climate action (carbon price)",.04*Math.min(100,i.carbonPrice||0)],["Environmental protection",1.5*un(i,"environment")],["Student visa cap",i.studentCap?-1:0]],regional:[["Resource rent tax",-10*(i.resourceRent||0)],["Carbon price",-.06*(i.carbonPrice||0)],["Energy transition",-2*(i.energyReform||0)],["Agricultural support",3*un(i,"agriculture")],["Regional development",3*un(i,"regional")],["Transport",1.5*un(i,"transport")],["Tariffs",.1*Math.min(15,i.tariff||0)]]}}var R0=i=>Vt(i.reduce((e,[,t])=>e+(Number.isFinite(t)?t:0),0),-25,25);function C0(i,e,t){let n=e.ind,s=i.p,r=i.cal,a=e.households?.groups,l=r.neutralCash+s.spreadMortgage,o=r.neutralCash+s.spreadBusiness,c=n.unemployment,h=n.cpi,u=(m,v)=>a?.[m]?a[m].incomeGrowth:v,d=n.realWageGrowth??.5,f=n.rentInflation??h,p=Vt(n.dwellingPriceYoY??0,-20,20),y=0;if(e.regions){let m=0;for(let v of["QLD","WA","TAS","NT"]){let _=e.regions.states[v];y+=_.uGap*_.lf,m+=_.lf}y/=m}let g=(t.env?.sectors?.AGR||0)+(t.env?.sectors?.MIN||0);return{renters:[["Rent inflation",-1.2*(f-3)],["Rent-to-income",-.5*((n.rentToIncome??28)-28)],["Real incomes",2*(u("renters",d)-1)],["Jobs",-1.5*(c-5)]],mortgagors:[["Mortgage rates",-3*(e.mortgage-l)],["House prices",.2*p],["Mortgage stress",-.3*((n.mortgageStress??15)-15)],["Real incomes",1.5*(u("mortgagors",d)-1)],["Jobs",-1*(c-5)]],retirees:[["Cost of living",-3*Math.max(0,h-3)],["Deposit rates",.8*((e.depositRate??e.cash)-(l-s.spreadMortgage+s.spreadDeposit))],["House prices",.1*p],["Real incomes",1.2*(u("retirees",.5)-.5)]],investors:[["House prices",.5*p],["Interest rates",-1.5*(e.mortgage-l)],["Rents",.4*(f-3)]],business:[["Growth",2*((n.gdpGrowth??2.3)-2.3)],["Financial stress",-.15*((n.fsi??15)-15)],["Borrowing costs",-1.5*(e.businessRate-o)],["Skills shortages",-.08*Math.max(0,(n.skillShortage??50)-50)]],workers:[["Unemployment",-4*(c-5)],["Real wages",3*d],["Underemployment",-.8*((n.underemployment??6.2)-6.2)]],students:[["Youth jobs",-.8*((n.youthUnemployment??10)-10)],["Rents",-.8*(f-3)],["Real incomes",1*(u("students",.5)-.5)]],regional:[["Commodity prices",.08*((n.commodityPrices??100)-100)],["Regional jobs",-2.5*y-1*(c-5)],["Growth",1*((n.gdpGrowth??2.3)-2.3)],["Farm & mine shocks",40*g]]}}function P0(i,e){let t=(i-50)/100,n=.345+.85*t,s=.335-.85*t,r=Vt(.12+e,.05,.25);n=Vt(n,.12,.65),s=Vt(s,.12,.65);let a=Math.max(.05,1-n-s-r),l=n+s+r+a;return{gov:n/l,opp:s/l,left:r/l,other:a/l}}function rd(i,e){let t=1/(e+1),n={},s=[],r=0;for(let[a,l]of Object.entries(i)){let o=Math.floor(l/t);n[a]=o,r+=o,s.push([a,l/t-o])}s.sort((a,l)=>l[1]-a[1]);for(let a=0;r<e;a=(a+1)%s.length)n[s[a][0]]++,r++;for(;r>e;){let a=Object.keys(n).sort((l,o)=>n[o]-n[l])[0];n[a]--,r--}return n}function ad(i,e){let t={};for(let n of Nt){let s=e.regions?.states?.[n.id];t[n.id]=i+n.lean-(s?.6*Vt(s.uGap,-4,4):0)}return t}function I0(i,e){let t={},n=[],s=0;for(let c of Nt){let h=T0((i[c.id]-50)/6.5),u=c.houseSeats*(1-e),d=u*h,f=u*(1-h),p=c.houseSeats*e;n.push([c.id,d,f,p]),s+=c.houseSeats}let r={gov:0,opp:0,cross:0};for(let[,c,h,u]of n)r.gov+=c,r.opp+=h,r.cross+=u;let a={gov:Math.floor(r.gov),opp:Math.floor(r.opp),cross:Math.floor(r.cross)},l=s-a.gov-a.opp-a.cross,o=Object.entries(r).map(([c,h])=>[c,h-Math.floor(h)]).sort((c,h)=>h[1]-c[1]);for(let c=0;l>0;c++,l--)a[o[c%3][0]]++;for(let[c,h,u,d]of n)t[c]={gov:h,opp:u,cross:d};return{...a,byState:t}}function D0(){let i={gov:3,opp:2,left:1,other:0},e={gov:2,opp:2,left:1,other:1},t={gov:2,opp:3,left:1,other:0},n={NSW:[e,i],VIC:[e,i],QLD:[{gov:2,opp:2,left:0,other:2},t],WA:[t,e],SA:[e,e],TAS:[e,i],ACT:[{gov:1,opp:0,left:0,other:1}],NT:[{gov:1,opp:1,left:0,other:0}]};return{byState:structuredClone(n)}}function Uc(i){let e={gov:0,opp:0,left:0,other:0};for(let t of Object.values(i.byState))for(let n of t)for(let s of Object.keys(e))e[s]+=n[s];return e}function L0(i,e){let t=i.senate.totals,n=A=>A.reduce((M,I)=>M+e[I],0)/A.length,s=n(["renters","workers","students"]),r=n(["business","investors","retirees","regional","mortgagors"]),a=0,l=0;for(let A of Qa)a+=Math.abs(e[A.id]),l+=A.weight*e[A.id];let o=1.6*Math.exp(-a),c=$a(.35*r-.2*s-1.1+o),h=$a(.35*s-.25*r-.2+o),u=$a(.9*l+.04*(i.capital-50)+.03*(i.approval-46)-.3+.5*o),d=t.opp,f=t.left,p=t.other,y=Math.floor((t.gov+d+f+p)/2)+1,g=[];{let A=1;for(let M=0;M<=p;M++)g.push(A*Math.pow(u,M)*Math.pow(1-u,p-M)),A=A*(p-M)/(M+1)}let m=A=>{let M=0;for(let I=Math.max(0,A);I<=p;I++)M+=g[I];return A>p?0:M},v=0;for(let A of[0,1])for(let M of[0,1]){let I=(A?c:1-c)*(M?h:1-h);v+=I*m(y-t.gov-A*d-M*f)}v=Vt(v,0,1);let _=(1-v)*.7*$a(.04*(i.capital-50)+.3*(1-Math.abs(s-r)/5)),b=t.gov+d*c+f*h+p*u;return{pPass:v,pAmend:_,pReject:1-v-_,expectedYes:b,needed:y,blocs:{opp:c,left:h,other:u}}}function k0(i,e){return e.reduce((t,n)=>t?.[n],i)}function Ad(i,e,t=[]){let n=Array.isArray(e)?[]:{};for(let[s,r]of Object.entries(e)){let a=[...t,s];if(r&&typeof r=="object"&&!Array.isArray(r))n[s]=Ad(i,r,a);else if(typeof r=="number"){let l=k0(i,a);n[s]=typeof l=="number"?l+.5*(r-l):r}else n[s]=r}return n}function N0(i,e,t,n,s){let r=e.politics,a=!i.scenario?.politicsOff,l=t.pol||i.policy,o=n.t,c=t.env||{},h=A0(l),u=C0(i,n,t),d={};for(let x of Qa){let T=Vt(u[x.id].reduce((W,[,F])=>W+(Number.isFinite(F)?F:0),0),-35,35),R=R0(h[x.id]),L=Vt(50+T+R,2,98),U=r?.groups?.[x.id]?.satisfaction,N=U===void 0?L:U+.2*(L-U),G=[...u[x.id],...h[x.id]].filter(([,W])=>Math.abs(W)>.05).sort((W,F)=>Math.abs(F[1])-Math.abs(W[1])).slice(0,4).map(([W,F])=>({label:W,value:Math.round(F*10)/10}));d[x.id]={label:x.label,weight:x.weight,bloc:x.bloc,satisfaction:N,target:L,outcome:T,policy:R,drivers:G}}let f=0;for(let x of Qa)f+=x.weight*d[x.id].satisfaction;let p=n.ind,y=52-3*(p.unemployment-5)-2*Math.max(0,p.cpi-3)+1.5*Vt((p.gdpGrowth??2.3)-2.3,-6,6)+1*Vt(p.realWageGrowth??0,-5,5),g=r?r.honeymoon*.8:0,m=(r?r.shock*.8:0)+(s?0:c.approval||0),v=r?r.quartersInOffice+1:12,_=-.4*Math.max(0,v/4-6),b=Vt(.6*f+.4*y-4+g+m+_,5,85),A=r?r.approval+.3*(b-r.approval):b,M=Vt(50+.45*(A-46),25,75),I=r?r.capital:60;s||(I=Vt(I+.6+.1*(A-45),0,100));let C=r?.senate?{byState:r.senate.byState}:D0();C.totals=Uc(C);let w={constraints:a,approval:A,approvalTarget:b,mood:y,honeymoon:g,shock:m,fatigue:_,capital:I,quartersInOffice:v,groups:d,tpp:M,stateSupport:ad(M,n),nextElection:r?.nextElection??i.scenario?.firstElection??6,electionCycle:12,house:r?.house||{gov:78,opp:58,cross:14},senate:C,elections:r?.elections||[],termsWon:r?.termsWon??0,governmentChanges:r?.governmentChanges??0,lastElection:r?.lastElection||null,lostOffice:!1,pending:[],resolved:r?.resolved||[],billCounter:r?.billCounter||0,parties:S0,synthetic:!0};for(let x of r?.pending||[]){if(x.proposedAt>=o){w.pending.push(x);continue}let T=a?L0(w,x.stance):{pPass:1,pAmend:0,pReject:0},R=zs(i.seed,"senate:"+x.id,o),L=R<T.pPass?"passed":R<T.pPass+T.pAmend?"amended":"rejected",U=L==="passed"?x.changes:L==="amended"?Ad(i.policy,x.changes):null;U&&x.autoApply&&typeof i.stage=="function"&&i.stage(U,`${x.title} (${L==="passed"?"passed by":"amended in"} the Senate)`),L==="rejected"&&a&&(w.capital=Vt(w.capital-3,0,100));let N={id:x.id,title:x.title,proposedAt:x.proposedAt,resolvedAt:o,outcome:L,draw:R,odds:T,applied:U};w.resolved=[...w.resolved.slice(-29),N],i.log?.push({t:o,type:"senate",text:`Senate: ${x.title} ${L}`})}if(!s&&a&&o>=w.nextElection){let x=1.6*Bn(i.seed,"election",o),T=-.5*Math.max(0,w.termsWon-2),R=Vt(50+.45*(A-46)+x+T,25,75),L=ad(R,n),U=Vt(.08+.004*(55-f),.03,.2),N=I0(L,U),G=.0015*((d.renters.satisfaction+d.students.satisfaction)/2<45?45-(d.renters.satisfaction+d.students.satisfaction)/2:0)+8e-4*((l.carbonPrice||0)<20?10:0),W={};for(let ae of Nt){let ce=P0(L[ae.id],G);ae.senators===2?W[ae.id]=[rd(ce,2)]:W[ae.id]=[C.byState[ae.id][1],rd(ce,6)]}w.senate={byState:W},w.senate.totals=Uc(w.senate);let F=N.gov>=76||N.gov>N.opp&&N.gov+N.cross*.5>=76,J={t:o,date:n.date,tpp:R,house:{gov:N.gov,opp:N.opp,cross:N.cross},senate:{...w.senate.totals},won:F,majority:N.gov>=76,stateTpp:L};if(w.house=J.house,w.lastElection=J,w.elections=[...w.elections,J],w.nextElection=o+12,F)w.termsWon+=1,w.honeymoon=4,w.capital=Vt(w.capital+15,0,100);else{w.lostOffice=!0,w.governmentChanges+=1,w.termsWon=0,w.quartersInOffice=0,w.honeymoon=7,w.capital=55;let ae=w.house;w.house={gov:ae.opp,opp:ae.gov,cross:ae.cross};let ce=ye=>({gov:ye.opp,opp:ye.gov,left:ye.left,other:ye.other});for(let ye of Ur)w.senate.byState[ye]=w.senate.byState[ye].map(ce);w.senate.totals=Uc(w.senate)}i.log?.push({t:o,type:"election",text:`Federal election: Government ${F?"re-elected":"defeated"} (2PP ${R.toFixed(1)}%, ${N.gov} of 150 seats)`})}n.politics=w,p.approval=A,p.politicalCapital=w.capital,p.tppPoll=M,p.groupSatisfaction=f}var F0={id:"politics",when:i=>!!i.politics,finalize(i,e,t,n,s){N0(i,e,t,n,s)}};Or.registerExtension(g0);Or.registerExtension(w0);Or.registerExtension(F0);var Rd=["January","February","March","April","May","June","July","August","September","October","November","December"],U0=[2,4,5,7,8,9,11,12],B0=5,O0=12,G0=7,z0=[1,4,7,10],H0=["summer","summer","autumn","autumn","autumn","winter","winter","winter","spring","spring","spring","summer"];function V0(i){return Number.isInteger(i?.year)&&[1,4,7,10].includes(i?.month)}function W0(i){let e=(i.month-1)/3+1;return e===1?{year:i.year-1,q:4}:{year:i.year,q:e-1}}function Br(i,e){let t=e.year*12+(e.month-1)+i,n=Math.floor(t/12),s=t%12+1,r=(i%3+3)%3,a=Math.floor((s-1)/3)+1,l=s>=7?n:n-1;return{m:i,year:n,month:s,monthName:Rd[s-1],date:`${n}-${String(s).padStart(2,"0")}`,quarter:`${n}Q${a}`,q:a,k:r,t:1+Math.floor(i/3),season:H0[s-1],wetSeasonNorth:s>=11||s<=4,financialYear:`${l}-${String((l+1)%100).padStart(2,"0")}`,flags:{rbaMeeting:U0.includes(s),budget:s===B0,myefo:s===O0,wageReview:s===G0,cpiRelease:z0.includes(s),quarterEnd:r===2}}}function Bc(i,e){for(let t=1;t<=12;t++)if(Br(i+t,e).flags.rbaMeeting)return t;return 12}var tn={kurrajong:{id:"kurrajong",title:"Kurrajong Downs",kind:"farm",town:"Dalby",area:"Darling Downs",state:"QLD",industry:"AGR",commodities:["beef","wheat","barley","cotton"],rateKey:"farmRate",rateMargin:.6,weatherZone:"qldInland",basin:null,feedback:{channel:"X",weight:.002}},mountainside:{id:"mountainside",title:"Mountainside",kind:"developer",town:"Jindabyne",area:"Snowy Monaro",state:"NSW",industry:"CON",commodities:[],rateKey:"devFinanceRate",rateMargin:2,weatherZone:"alpine",basin:null,feedback:{channel:"Idw",weight:.004}},restaurants:{id:"restaurants",title:"Kevin and Fred's restaurant group",kind:"hospitality",town:"Lorne",area:"Great Ocean Road",state:"VIC",industry:"ACC",commodities:["beef","lamb","wineBulk"],rateKey:"businessRate",rateMargin:0,weatherZone:"vicCoast",basin:null,feedback:{channel:"C",weight:5e-4}},mine:{id:"mine",title:"Pilbara iron ore mine",kind:"mine",town:"Tom Price",area:"Pilbara",state:"WA",industry:"MIN",commodities:["ironOre","oil"],rateKey:"businessRate",rateMargin:0,weatherZone:"pilbara",basin:null,feedback:{channel:"X",weight:.03}},vineyard:{id:"vineyard",title:"Riverland vineyard",kind:"vineyard",town:"Renmark",area:"Riverland",state:"SA",industry:"AGR",commodities:["wineBulk"],rateKey:"farmRate",rateMargin:.6,weatherZone:"riverland",basin:"murray",feedback:{channel:"X",weight:.001}}},Oc=Object.keys(tn),Os={ironOre:{label:"Iron ore",weight:.34,beta:1.25,rho:.94,sd:.03,level:1,drift:0},coal:{label:"Coal",weight:.2,beta:1.05,rho:.94,sd:.035,level:1,drift:0},lng:{label:"LNG",weight:.2,beta:.85,rho:.95,sd:.03,level:1,drift:0},gold:{label:"Gold",weight:.08,beta:.2,rho:.96,sd:.02,level:1,drift:0},lithium:{label:"Lithium",weight:.03,beta:1.1,rho:.95,sd:.06,level:1,drift:0},wheat:{label:"Wheat",weight:.04,beta:.45,rho:.92,sd:.03,level:1,drift:0},barley:{label:"Barley",weight:.01,beta:.45,rho:.92,sd:.03,level:1,drift:0},beef:{label:"Beef",weight:.04,beta:.35,rho:.94,sd:.022,level:1,drift:0},lamb:{label:"Lamb",weight:.015,beta:.3,rho:.94,sd:.025,level:1,drift:0},wool:{label:"Wool",weight:.01,beta:.4,rho:.94,sd:.025,level:1,drift:0},cotton:{label:"Cotton",weight:.01,beta:.45,rho:.92,sd:.03,level:1,drift:0},wineBulk:{label:"Bulk wine",weight:.005,beta:.15,rho:.97,sd:.012,level:.72,drift:-.01}},Gs=Object.keys(Os);function X0(){let i={};for(let e of Gs)i[e]=0;return{dev:i,shocks:[],index:null}}function od(i,e,t,n,s){let r=Math.log(n);i.shocks=(i.shocks||[]).filter(u=>e<u.start+u.months+36);let a={};for(let u of Gs){let d=Os[u];i.dev[u]=d.rho*i.dev[u]+d.sd*Bn(t,"ozbot:com:"+u,e);let f=0;for(let p of i.shocks){if(p.item!==u||e<p.start)continue;let y=e-(p.start+p.months);f+=Math.log(1+p.pct/100)*(y<0?1:Math.pow(.85,y+1))}a[u]=d.level*Math.exp((d.beta-1)*r+i.dev[u]+d.drift*e/12+f)}let l=0;for(let u of Gs)l+=Os[u].weight;let o=0;for(let u of Gs)o+=Os[u].weight*a[u]/Os[u].level;let c=n*l/o,h={};for(let u of Gs)h[u]=100*a[u]*c;return h.oil=100*s,i.index=h,i}function Y0(i,e,t,n,s){if(!Os[e])throw new Error("Unknown commodity: "+e);i.shocks.push({item:e,pct:t,start:n,months:Math.max(1,s|0)})}var Fn=(i,e,t)=>Math.max(e,Math.min(t,i)),Zc={qldInland:{label:"Darling Downs and inland Queensland",state:"QLD",enso:.55,iod:.15,fire:{8:.4,9:.8,10:1,11:.8,12:.5}},qldCoast:{label:"Queensland coast and tropics",state:"QLD",enso:.5,iod:.05,fire:{8:.3,9:.6,10:.7,11:.4},cyclone:.5},nswCoast:{label:"New South Wales coast",state:"NSW",enso:.45,iod:.2,fire:{9:.4,10:.7,11:.9,12:1,1:.9,2:.5}},alpine:{label:"Snowy Mountains",state:"NSW",enso:.4,iod:.3,fire:{11:.4,12:.8,1:1,2:.9,3:.4},snow:!0},vicCoast:{label:"Victorian coast and Otways",state:"VIC",enso:.35,iod:.4,fire:{12:.6,1:1,2:1,3:.6}},riverland:{label:"Riverland and Murray",state:"SA",enso:.35,iod:.45,fire:{11:.4,12:.8,1:1,2:.9,3:.4}},pilbara:{label:"Pilbara",state:"WA",enso:.25,iod:.1,fire:{9:.3,10:.5,11:.5},cyclone:.6},swWA:{label:"South-west Western Australia",state:"WA",enso:.1,iod:.3,fire:{12:.7,1:1,2:1,3:.6}},tas:{label:"Tasmania",state:"TAS",enso:.2,iod:.3,fire:{12:.4,1:.8,2:.8,3:.4}},topEnd:{label:"Top End",state:"NT",enso:.45,iod:.05,fire:{6:.5,7:.8,8:1,9:1,10:.7},cyclone:.7},centre:{label:"Central Australia",state:"NT",enso:.4,iod:.1,fire:{9:.4,10:.6,11:.6,12:.4}}},jc=Object.keys(Zc),$0={NSW:"nswCoast",VIC:"vicCoast",QLD:"qldCoast",WA:"swWA",SA:"riverland",TAS:"tas",NT:"topEnd",ACT:"alpine"};function q0(){let i={};for(let e of jc)i[e]={rainfallAnomaly:0,soilMoisture:.5,fireDanger:0,heat:0,cycloneRisk:0,snowDepth:0,fuelLoad:.5};return{ensoIdx:0,iodIdx:0,enso:0,iod:0,zones:i,waterAllocation:{murray:100}}}var ld=i=>i>.5?1:i<-.5?-1:0;function K0(i,e,t,n){let s=n.month,r=s>=3&&s<=5?.8:.94;i.ensoIdx=Fn(r*i.ensoIdx+.22*Bn(t,"ozbot:enso",e),-2,2),i.iodIdx=Fn((s>=12||s<=4?.5:.88)*i.iodIdx+.25*Bn(t,"ozbot:iod",e)+.08*i.ensoIdx,-2,2),i.enso=ld(i.ensoIdx),i.iod=ld(i.iodIdx);let a=0;for(let o of jc){let c=Zc[o],h=i.zones[o],u=Fn(-c.enso*i.ensoIdx-c.iod*i.iodIdx+.45*Bn(t,"ozbot:rain:"+o,e),-1,1);h.rainfallAnomaly=u,h.soilMoisture=Fn(h.soilMoisture+.1*u+.03*(.5-h.soilMoisture),0,1),h.heat=Fn(.3*i.ensoIdx-.25*u+.4*Bn(t,"ozbot:heat:"+o,e),-1,1),h.fuelLoad=Fn(h.fuelLoad+.02*(u>0?u:0)+.004-.01*(h.fireDanger>.7?1:0),0,1);let d=c.fire[s]||0;if(h.fireDanger=Fn(d*(.25+.75*(1-h.soilMoisture))*(.75+.35*Math.max(0,h.heat))*(.7+.6*h.fuelLoad),0,1),h.cycloneRisk=c.cyclone&&n.wetSeasonNorth?Fn(c.cyclone*(.5-.25*i.ensoIdx)*(s<=3?1.2:.7),0,1):0,c.snow){let f=s>=6&&s<=9?[.45,.85,1,.7][s-6]:s===10?.2:0;h.snowDepth=Fn(f*(.75+.35*u-.25*h.heat-.08*i.ensoIdx),0,1.2)}(o==="riverland"||o==="alpine"||o==="vicCoast")&&(a+=h.soilMoisture/3)}let l=Fn(100*(.25+1.5*a),20,100);return i.waterAllocation.murray=Fn(i.waterAllocation.murray+.25*(l-i.waterAllocation.murray),0,100),i}var as=i=>Math.round(i*100)/100;function Gc(i,e){let t=i.zones[e];if(!t)return null;let n={rainfallAnomaly:as(t.rainfallAnomaly),soilMoisture:as(t.soilMoisture),fireDanger:as(t.fireDanger),heat:as(t.heat),cycloneRisk:as(t.cycloneRisk),fuelLoad:as(t.fuelLoad)};return Zc[e].snow&&(n.snowDepth=as(t.snowDepth)),n}var cd=(i,e,t)=>Math.max(e,Math.min(t,i)),Z0=Math.pow(.75,4/8),fi={hawk:{label:"Hawk",taylorPi:2,taylorY:.25,note:"puts more weight on inflation"},balanced:{label:"Balanced",taylorPi:1.5,taylorY:.5,note:"weighs inflation and jobs as the engine does"},dove:{label:"Dove",taylorPi:1.2,taylorY:.8,note:"puts more weight on jobs and growth"}};function j0(){return{neutralAdj:0,decisions:[],lastChangeM:null}}function hd(i,e,t,n){let s=fi[n.stance]||fi.balanced,r={...i.p,taylorRho:Z0,taylorPi:s.taylorPi,taylorY:s.taylorY},a={...i.cal,neutralCash:i.cal.neutralCash+(n.driftFix?e.neutralAdj:0)},l=t.piE<=3?Math.max(0,n.lookThrough||0):0,o={ind:{cpi:t.cpi-l,moneyGrowth:t.moneyGrowth},piE:t.piE,gapEst:t.gapEst,gap:t.gap,fsi:t.fsi,ngdpGap:t.ngdpGap,cash:n.cashNow},c=bd(o,i.effectivePolicy,r,a,{worldRate:t.worldRate}),h=t.gapEst<0?r.phNeg*t.gapEst:r.phPos*t.gapEst+r.phConv*t.gapEst*t.gapEst,u=.5*(t.cpi-l)+.5*(t.piE+h*.5),d=s.taylorPi*(u-r.piTarget)+s.taylorY*t.gapEst;return{rate:c,change:c-n.cashNow,target:a.neutralCash+d,neutral:a.neutralCash,pressure:d,piF:u,miss:t.cpi-l-r.piTarget,lookedThrough:l}}function J0(i,e){i.neutralAdj=cd(i.neutralAdj+.015*cd(e,-2,2),-1.5,1.5)}var zc=i=>i.toFixed(2)+"%";function Hc(i,e,t,n="Reserve Bank"){let s=Math.round((i.rate-t)*100),r=e.cpi>3?`inflation at ${e.cpi.toFixed(1)}% is above the 2 to 3% target`:e.cpi<2?`inflation at ${e.cpi.toFixed(1)}% is below the 2 to 3% target`:`inflation at ${e.cpi.toFixed(1)}% is inside the 2 to 3% target`,a=e.gapEst>.5?"the economy is running above capacity":e.gapEst<-.5?`there is spare capacity, with unemployment at ${e.unemployment.toFixed(1)}%`:"the economy is close to capacity",l=i.lookedThrough>.05?" The Board is looking through a temporary supply shock to prices.":"",o=e.fsi>45?" Financial stress is also weighing on the decision.":"",c;s>0?c=`${n} lifts the cash rate ${s} basis points to ${zc(i.rate)}`:s<0?c=`${n} cuts the cash rate ${-s} basis points to ${zc(i.rate)}`:c=`${n} holds the cash rate at ${zc(i.rate)}`;let h=`${r[0].toUpperCase()}${r.slice(1)} and ${a}.${l}${o}`;return{headline:c,why:h}}var Xc=(i,e,t)=>Math.max(e,Math.min(t,i)),Hs={stimulus:1,repairDebt:55,repairDeficit:-3,emergencyFall:-.8,emergencyGap:6,repairGapFloor:-.8};function Q0(i,e,t,n=Hs){return i.gdpQ<n.emergencyFall&&e-t>n.emergencyGap}function eg(i,e,t,n=Hs){let s=.006*n.stimulus;return{pa:e+s,ta:t+s,text:`Emergency stimulus: real GDP fell ${Math.abs(i.gdpQ).toFixed(1)}% in the quarter. The government announces about $${Math.round(2*s*i.potentialGDP)}bn a year of extra spending and payments.`}}function tg(i,e,t,n,s=Hs){let r=i.outputGap,a=i.debtGDP,l=i.budgetGDP,o=[];if(r<-1.5||i.cyclical>1){let c=Xc(-r*.0015,.001,.006)*s.stimulus;e+=c,t+=c/2,o.push(`spare capacity (output gap ${r.toFixed(1)}%) justifies support for demand`)}else r>1||i.cpi>4?(e=Math.min(e,0)-.003,t=Math.min(t,0)-.001,o.push(`with the economy running hot (output gap ${r.toFixed(1)}%, inflation ${i.cpi.toFixed(1)}%) stimulus is withdrawn and the budget tightened to support the Reserve Bank`)):r>.5&&e+t>5e-4?(e*=.5,t*=.5,o.push("the economy is near capacity, so temporary stimulus is withdrawn")):(a>s.repairDebt||l<s.repairDeficit)&&r>s.repairGapFloor?(e-=.002,t-=.001,o.push(`debt of ${a.toFixed(0)}% of GDP and a deficit of ${Math.abs(Math.min(0,l)).toFixed(1)}% call for gradual repair`)):l>1.5&&a<30?(t+=.002,o.push("a comfortable surplus funds modest increases in payments")):o.push("settings are broadly appropriate, so the budget is largely unchanged");return{pa:e,ta:t,text:`Budget ${n}\u2013${String((n+1)%100).padStart(2,"0")}: ${o.join("; ")}.`}}function Jc(i,e){return{purchasesAdj:+Xc(i,-.03,.04).toFixed(5),transfersAdj:+Xc(e,-.02,.03).toFixed(5)}}var cs={cautious:{label:"Cautious",tune:{...Hs,stimulus:.6,repairDebt:45,repairDeficit:-2},note:"smaller packages, starts repairing the budget sooner"},balanced:{label:"Balanced",tune:{...Hs},note:"Commonwealth's autonomous government"},bigSpender:{label:"Big spender",tune:{...Hs,stimulus:1.4,repairDebt:70,repairDeficit:-4.5},note:"larger packages, tolerates more debt"}},ng=24,ig={repairGapFloor:-1.5};function sg(){return{lastEmergencyT:-99,decisions:[],packages:[]}}var Cd=(i,e)=>({...(cs[i]||cs.balanced).tune,...e?ig:{}});function rg(i,e,t,n,s=!1){let r=tg(i,e.purchasesAdj||0,e.transfersAdj||0,t,Cd(n,s));return{changes:Jc(r.pa,r.ta),text:r.text}}function ag(i,e,t,n,s,r=!1,a=0){let l=Cd(s,r);if(!Q0(e,n,i.lastEmergencyT,l))return null;i.lastEmergencyT=n;let o=t.purchasesAdj||0,c=t.transfersAdj||0,h=eg(e,o,c,l),u=Jc(h.pa,h.ta);return r&&(i.packages=[...i.packages||[],{pa:u.purchasesAdj-o,ta:u.transfersAdj-c,untilM:a+ng}]),{changes:u,text:h.text}}function og(i,e,t){let n=(i.packages||[]).filter(a=>t>=a.untilM);if(!n.length)return null;i.packages=i.packages.filter(a=>t<a.untilM);let s=e.purchasesAdj||0,r=e.transfersAdj||0;for(let a of n)s-=a.pa,r-=a.ta;return{changes:Jc(s,r),text:"Emergency stimulus ends: the temporary spending and payments announced two years ago expire as planned."}}var ud="ozbot-economy",dd=1,qa=(i,e,t)=>Math.max(e,Math.min(t,i)),Ie=(i,e=2)=>typeof i=="number"&&Number.isFinite(i)?Math.round(i*10**e)/10**e:i,lg={spreadMortgage:1.9},cg={real2026:{label:"Real start: Australia at the end of 2026",start:{year:2027,month:1},init:{inflation:3.9,unemployment:4.8,cash:4.85,debtGDP:34},params:{e0:.665}},steady:{label:"Steady state: the engine's textbook starting point",start:{year:2027,month:1},init:{},params:{}}},fd=["cpi","underlying","inflationExpectations","wageGrowth","realWageGrowth","gdpGrowth","outputGap","unemployment","naturalRate","participation","budgetGDP","debtGDP","netDebtGDP","revenueGDP","spendingGDP","currentAccountGDP","creditGrowth","fsi","bondYield","energyInflation","rentInflation","dwellingPriceYoY","householdDebtIncome","approval","riskAppetite","worldRate","worldGrowth","capitalRatio","arrears","popGrowth"],pd=["aud","twi","termsOfTrade","dwellingPrices","constructionCosts","energyPrice","commodityPrices","approvals","rents","nominalGDP","realGDP","pop"],md=["commodityPrice","commodityDemand","worldDemand","servicesX","energy","confC","confB"],hg=["gspGrowth","u","popGrowth"],ug=["dwellingPrice","pop","medianPrice"],dg=["growth","utilisation"],Bs=(i,e,t,n)=>{if(t>=2||i===void 0||i===null)return e;let s=1/(3-t);return n&&i>0&&e>0?i*Math.pow(e/i,s):i+(e-i)*s};function os(i,e){for(let[t,n]of Object.entries(e||{}))n&&typeof n=="object"&&!Array.isArray(n)?i[t]=os(i[t]&&typeof i[t]=="object"?i[t]:{},n):i[t]=n;return i}var Qc=class Ka{constructor(e={}){let t=cg[e.preset||"real2026"];if(!t)throw new Error("Unknown start preset: "+e.preset);let n=e.start||t.start;if(!V0(n))throw new Error("A game must start in January, April, July or October.");this.opts={seed:(e.seed??20270101)>>>0,preset:e.preset||"real2026",start:{year:n.year,month:n.month},init:{...t.init,...e.init||{}},params:{...lg,...t.params,...e.params||{}},driftFix:e.driftFix!==!1,engineEvents:!!e.engineEvents,noise:e.noise??1},this.sim=new Or(Ka.engineScenario(this.opts));let s=this.sim.state;this.ms={m:-1,seats:{rba:"auto",treasurer:"auto",...e.seats||{}},rbaStance:e.rbaStance||"balanced",treasurerStyle:e.treasurerStyle||"balanced",cash:s.cash,cashPath:[],pendingCash:null,fiscal:{},pendingBudget:null,programs:[],rba:j0(),treasurer:sg(),weather:q0(),basket:X0(),shocks:[],reports:{},lastReports:{},fbAcc:{},feedback:null,shown:null,shownEnv:null,shownStates:null,shownIndustries:null,spreads:null,view:null,awardWageStep:null,derived:null,targetNote:null,news:[],seenNews:{},engineNewsN:this.sim.news.length,history:[]},this._seedShown()}static engineScenario(e){return{id:"ozbot",title:"OzBot shared economy",profile:"commonwealth",profileOverrides:{randomEvents:!!e.engineEvents,subgameFeedback:!0,noise:e.noise??1},seed:e.seed,start:W0(e.start),init:e.init,params:e.params,policy:{rbaMode:"player"}}}get calendar(){return Br(Math.max(0,this.ms.m),this.opts.start)}get nextCalendar(){return Br(this.ms.m+1,this.opts.start)}get month(){return this.ms.m}_seedShown(){let e=this.sim.state,t=this.ms,n=this.sim.exo.get(e.t);t.shown={};for(let s of[...fd,...pd])typeof e.ind[s]=="number"&&(t.shown[s]=e.ind[s]);t.shownEnv={};for(let s of md)t.shownEnv[s]=n[s];t.shownStates={},t.shownIndustries={},this._regionsInto(e,2),t.spreads={mortgage:e.mortgage-e.cash,business:e.businessRate-e.cash,deposit:(e.depositRate??e.cash-.6)-e.cash},t.view=this._viewOf(e,n),od(t.basket,-1,this.opts.seed,n.commodityPrice,n.energy),this._derive()}_viewOf(e,t){return{cpi:e.ind.cpi,piE:e.piE,gapEst:e.gapEst??e.gap,gap:e.gap,fsi:e.fsi||0,moneyGrowth:e.ind.moneyGrowth,ngdpGap:e.ngdpGap??0,unemployment:e.ind.unemployment,worldRate:t.worldRate,gdpGrowth:e.ind.gdpGrowth,t:e.t}}_regionsInto(e,t){let n=this.ms,s=e.regions;if(s){for(let[r,a]of Object.entries(s.states)){let l=n.shownStates[r]=n.shownStates[r]||{};for(let o of hg)l[o]=Bs(l[o],a[o],t,!1);for(let o of ug)l[o]=Bs(l[o],a[o],t,!0);l.gspShare=a.gspShare,l.shock=a.shock}for(let[r,a]of Object.entries(s.industries)){let l=n.shownIndustries[r]=n.shownIndustries[r]||{};for(let o of dg)l[o]=Bs(l[o],a[o],t,!1);l.share=a.share,l.shock=a.shock}}}setSeat(e,t){if(!["rba","treasurer"].includes(e)||!["auto","player"].includes(t))throw new Error("setSeat(seat, mode): seat is rba or treasurer; mode is auto or player");this.ms.seats[e]=t,e==="rba"&&t==="auto"&&(this.ms.pendingCash=null)}setRbaStance(e){if(!fi[e])throw new Error("Unknown stance: "+e);this.ms.rbaStance=e}setTreasurerStyle(e){if(!cs[e])throw new Error("Unknown style: "+e);this.ms.treasurerStyle=e}setCashRate(e){if(this.ms.seats.rba!=="player")throw new Error('The RBA seat is on autopilot. Call setSeat("rba", "player") first.');let t=qa(Math.round(e*100)/100,this.sim.p.elb,18);return this.ms.pendingCash=t,{rate:t,appliesIn:Bc(this.ms.m,this.opts.start)}}rbaAdvice(){let e=this.ms,t=hd(this.sim,e.rba,e.view,{stance:e.rbaStance,driftFix:this.opts.driftFix,lookThrough:this._lookThrough(e.m+1),cashNow:e.cash});return{rate:t.rate,change:Ie(t.change),neutral:Ie(t.neutral),meetingIn:Bc(e.m,this.opts.start),...Hc(t,e.view,e.cash,"Staff advice: the Reserve Bank")}}setFiscal(e,{effective:t="now",note:n=null}={}){if(this.ms.seats.treasurer!=="player")throw new Error('The Treasurer seat is on autopilot. Call setSeat("treasurer", "player") first.');let s=this.sim.policy;for(let r of Object.keys(e)){if(!(r in s))throw new Error("Unknown policy setting: "+r);if(["cashRate","rbaMode","regime","qe","forwardGuidance"].includes(r))throw new Error(r+" belongs to the Reserve Bank, not the Treasurer")}return t==="budget"?this.ms.pendingBudget=os(this.ms.pendingBudget||{},structuredClone(e)):os(this.ms.fiscal,structuredClone(e)),n&&this._news({kind:"treasury",source:"Canberra",headline:n,why:t==="budget"?"Announced for the Budget. It takes effect on 1 July.":"Takes effect this month."},this.ms.m+1),{effective:t}}setProgram(e,t=!0){let n=new Set(this.ms.programs);t?n.add(e):n.delete(e),this.ms.programs=[...n].sort()}injectShock(e){let t=this.ms,n=this.nextCalendar,s=e.custom||Ja[e.id];if(!s)throw new Error('Unknown shock "'+e.id+'": give an engine event id or a custom definition');let r=Math.max(1,Math.round(e.months??(e.custom?6:(s.dur[0]+s.dur[1])/2*3))),a=e.mag??1,l={t:n.t,id:e.id,mag:a,dur:Math.max(1,Math.round(r/3)),w0:(3-n.k)/3};e.custom&&(l.custom=structuredClone(e.custom)),this.sim.injectEvent(l);let o=e.title||s.title||e.id,c={id:e.id,title:o,region:e.region||"national",severity:e.severity||(a>1.2?"severe":a>.7?"major":"minor"),startM:n.m,months:r,mag:a,supply:!!e.supply,cost:(s.effects?.cost||0)*a};t.shocks.push(c),t.seenNews[l.t+":"+e.id]=1;let h=e.headline||(s.headline?s.headline[(this.opts.seed+n.m)%s.headline.length]:o);return this._news({kind:"shock",source:"world",id:e.id,region:c.region,headline:h,why:e.why||s.teach||s.body||"",major:c.severity!=="minor"},n.m),c}commodityShock(e,t,n){Y0(this.ms.basket,e,t,this.ms.m+1,n)}_lookThrough(e){let t=0;for(let n of this.ms.shocks)n.supply&&e>=n.startM&&e<n.startM+n.months+3&&(t+=Math.max(0,n.cost)*.25);return t}submitReport(e,t={}){if(!tn[e])throw new Error("Unknown site: "+e);let n=t.activity??0;if(typeof n!="number"||!Number.isFinite(n))throw new Error("report.activity must be a number");this.ms.reports[e]={...structuredClone(t),activity:qa(n,-1,1)}}_collectReports(e){let t=this.ms;e.k===0&&(t.fbAcc={});for(let s of Oc){let r=t.reports[s];t.fbAcc[s]=(t.fbAcc[s]||0)+(r?r.activity:0),r&&(t.lastReports[s]={...r,m:e.m},r.headline&&this._news({kind:"subgame",source:tn[s].town,site:s,region:tn[s].state,headline:String(r.headline),why:""},e.m))}t.reports={};let n={X:0,Idw:0,C:0,supplyLoss:0};for(let s of Oc)n[tn[s].feedback.channel]+=tn[s].feedback.weight*t.fbAcc[s]/3;return t.feedback=n,n}advanceMonth(){let e=this.ms,t=this.sim,n=e.m+1,s=Br(n,this.opts.start);K0(e.weather,n,this.opts.seed,s),e.shocks=e.shocks.filter(d=>n<d.startM+d.months+6);let r=t.state.ind;if(s.flags.wageReview&&(e.awardWageStep=Ie(qa(r.cpi+.5-.5*Math.max(0,r.unemployment-r.naturalRate),1.5,7)*4,0)/4,this._news({kind:"calendar",source:"Fair Work Commission",headline:`Annual wage review: award wages rise ${e.awardWageStep.toFixed(2)}% from 1 July`,why:`Inflation was ${r.cpi.toFixed(1)}% and unemployment ${r.unemployment.toFixed(1)}% when the Commission decided.`},n)),s.month===7&&e.pendingBudget&&(os(e.fiscal,e.pendingBudget),e.pendingBudget=null,this._news({kind:"treasury",source:"Canberra",headline:`Budget ${s.financialYear} measures take effect`,why:"The new financial year starts on 1 July."},n)),e.seats.treasurer==="auto"){let d={purchasesAdj:t.policy.purchasesAdj,transfersAdj:t.policy.transfersAdj,...e.fiscal},f=og(e.treasurer,d,n);if(f&&(os(e.fiscal,f.changes),Object.assign(d,f.changes),this._news({kind:"treasury",source:"Canberra",headline:f.text,why:"Emergency packages are temporary, so they do not add to the deficit for ever."},n)),s.flags.budget){let p=rg(r,d,s.year,e.treasurerStyle,this.opts.driftFix);e.pendingBudget=os(e.pendingBudget||{},p.changes),e.treasurer.decisions=[...e.treasurer.decisions.slice(-39),{m:n,text:p.text}],this._news({kind:"treasury",source:"Canberra",headline:p.text,why:"The Treasurer (autopilot) reads the latest published quarter. Measures start on 1 July.",major:!0},n)}else if(s.k===0&&n>0){let p=ag(e.treasurer,r,d,t.state.t,e.treasurerStyle,this.opts.driftFix,n);p&&(os(e.fiscal,p.changes),e.treasurer.decisions=[...e.treasurer.decisions.slice(-39),{m:n,text:p.text}],this._news({kind:"treasury",source:"Canberra",headline:p.text,why:"Emergency packages start straight away.",major:!0},n))}}s.flags.rbaMeeting&&this._rbaMeeting(s),s.k===0&&(e.cashPath=[]),e.cashPath.push(e.cash);let a=this._collectReports(s),l=(e.cashPath.reduce((d,f)=>d+f,0)+e.cash*(3-e.cashPath.length))/3;t.stage({...structuredClone(e.fiscal),rbaMode:"player",cashRate:+l.toFixed(6)}),t.setFeedback(a.X||a.Idw||a.C||a.supplyLoss?a:null);let o;s.k<2?(o=t.clone(),o.step()):(t.step(),o=t);let c=o.state,h=o.ctx.env,u={gdpGrowth:e.targetNote?.gdpGrowth,cpi:e.targetNote?.cpi};for(let d of fd)typeof c.ind[d]=="number"&&(e.shown[d]=Bs(e.shown[d],c.ind[d],s.k,!1));for(let d of pd)typeof c.ind[d]=="number"&&(e.shown[d]=Bs(e.shown[d],c.ind[d],s.k,!0));for(let d of md)e.shownEnv[d]=Bs(e.shownEnv[d],h[d],s.k,!0);if(this._regionsInto(c,s.k),e.spreads={mortgage:c.mortgage-c.cash,business:c.businessRate-c.cash,deposit:(c.depositRate??c.cash-.6)-c.cash},e.view=this._viewOf(c,h),s.k>0&&u.gdpGrowth!==void 0){let d=c.ind.gdpGrowth-u.gdpGrowth,f=c.ind.cpi-u.cpi;(Math.abs(d)>.3||Math.abs(f)>.3)&&this._news({kind:"revision",source:"Bureau of Statistics",headline:`Forecasts for the ${s.quarter.replace("Q"," Q")} quarter revised: growth ${d>=0?"up":"down"} ${Math.abs(d).toFixed(1)} points, inflation ${f>=0?"up":"down"} ${Math.abs(f).toFixed(1)}`,why:"New decisions and events this month changed the outlook for the quarter."},n)}return e.targetNote=s.k<2?{gdpGrowth:c.ind.gdpGrowth,cpi:c.ind.cpi}:null,od(e.basket,n,this.opts.seed,e.shownEnv.commodityPrice,e.shownEnv.energy),this._derive(),this._engineNews(o,s),s.k===2&&(e.engineNewsN=t.news.length),e.m=n,e.history.push(this._historyRow(s)),this.snapshot()}run(e,t){let n=null;for(let s=0;s<e;s++)n=this.advanceMonth(),t?.(n,this);return n}_rbaMeeting(e){let t=this.ms,n=t.cash,s=hd(this.sim,t.rba,t.view,{stance:t.rbaStance,driftFix:this.opts.driftFix,lookThrough:this._lookThrough(e.m),cashNow:n}),r=n,a;t.seats.rba==="auto"?(r=s.rate,a=Hc(s,t.view,n).why):(t.pendingCash!==null&&(r=t.pendingCash),t.pendingCash=null,a=`The Governor's call. ${s.rate>r+.01?`Staff had recommended ${s.rate.toFixed(2)}%, a higher rate.`:s.rate<r-.01?`Staff had recommended ${s.rate.toFixed(2)}%, a lower rate.`:"The decision matched the staff recommendation."}`),this.opts.driftFix&&J0(t.rba,s.miss);let l=Hc({...s,rate:r},t.view,n);t.cash=r,Math.abs(r-n)>1e-9&&(t.rba.lastChangeM=e.m),t.rba.decisions=[...t.rba.decisions.slice(-47),{m:e.m,date:e.date,from:n,to:r,advice:s.rate,by:t.seats.rba}],this._news({kind:"rba",source:"Reserve Bank",headline:l.headline,why:a,major:Math.abs(r-n)>1e-9,from:n,to:r},e.m)}_derive(){let e=this.ms,t=e.shown,n=e.shownEnv,s=this.sim.p,r=e.cash+e.spreads.mortgage,a=e.cash+e.spreads.business,l=e.history.length>=12?e.history[e.history.length-12].mortgageRate:r,o=e.basket.index||{},c=((o.wheat??100)+(o.beef??100)+(o.lamb??100))/3;e.derived={mortgageRate:r,businessRate:a,depositRate:Math.max(0,e.cash+e.spreads.deposit),farmRate:a+.6,devFinanceRate:a+2,realCash:e.cash-t.inflationExpectations,consumerConfidence:100+400*(n.confC-1)-3*(t.unemployment-t.naturalRate)-4*Math.max(0,t.cpi-3)-2*(r-l),businessConfidence:250*(n.confB-1)+5*t.outputGap-2*(e.cash-t.inflationExpectations-s.rNeutralCash),fuelPrice:190*(.45+.55*n.energy*(s.e0/t.aud)),cpiFood:.02*(c-100),globalDemand:{china:100*n.commodityDemand,world:100*n.worldDemand,services:100*n.servicesX}}}_engineNews(e,t){let n=this.ms;for(let s of e.news.slice(n.engineNewsN)){let r=s.t+":"+s.id;n.seenNews[r]||(n.seenNews[r]=1,!(s.kind==="endogenous"&&s.t===1)&&this._news({kind:s.kind==="event"?"shock":"economy",source:s.kind==="event"?"world":"economy",id:s.id,headline:s.headline,why:s.teach||s.body||"",major:!!s.major},t.m))}}_news(e,t){let n=Br(Math.max(0,t),this.opts.start);this.ms.news.push({m:n.m,date:n.date,...e}),this.ms.news.length>600&&this.ms.news.splice(0,this.ms.news.length-600)}newsSince(e=this.ms.m){return this.ms.news.filter(t=>t.m>=e)}_historyRow(e){let t=this.ms.shown,n=this.ms.derived;return{m:e.m,date:e.date,cash:this.ms.cash,mortgageRate:Ie(n.mortgageRate),cpi:Ie(t.cpi),unemployment:Ie(t.unemployment),gdpGrowth:Ie(t.gdpGrowth),outputGap:Ie(t.outputGap),wageGrowth:Ie(t.wageGrowth),aud:Ie(t.aud,4),budgetGDP:Ie(t.budgetGDP),debtGDP:Ie(t.debtGDP,1),dwellingPrices:Ie(t.dwellingPrices,1),consumerConfidence:Ie(n.consumerConfidence,1),ironOre:Ie(this.ms.basket.index.ironOre,1)}}get history(){return this.ms.history}_national(){let e=this.ms.shown,t=this.ms.derived;return{cash:Ie(this.ms.cash),mortgageRate:Ie(t.mortgageRate),businessRate:Ie(t.businessRate),depositRate:Ie(t.depositRate),farmRate:Ie(t.farmRate),devFinanceRate:Ie(t.devFinanceRate),bondYield:Ie(e.bondYield),realCash:Ie(t.realCash),cpi:Ie(e.cpi),underlying:Ie(e.underlying),cpiFood:Ie(t.cpiFood),cpiEnergy:Ie(e.energyInflation),inflationExpectations:Ie(e.inflationExpectations),wageGrowth:Ie(e.wageGrowth),gdpGrowth:Ie(e.gdpGrowth),outputGap:Ie(e.outputGap),unemployment:Ie(e.unemployment),naturalRate:Ie(e.naturalRate),aud:Ie(e.aud,4),twi:Ie(e.twi,1),termsOfTrade:Ie(e.termsOfTrade,1),consumerConfidence:Ie(t.consumerConfidence,0),businessConfidence:Ie(t.businessConfidence,0),approval:Ie(e.approval,1),dwellingPrices:Ie(e.dwellingPrices,1),dwellingPriceYoY:Ie(e.dwellingPriceYoY,1),constructionCosts:Ie(e.constructionCosts,1),approvals:Ie(e.approvals,1),creditGrowth:Ie(e.creditGrowth,1),fsi:Ie(e.fsi,1),householdDebtIncome:Ie(e.householdDebtIncome,0),fuelPrice:Ie(t.fuelPrice,0),energyPrice:Ie(e.energyPrice,1)}}_shocksView(e){let t=this.ms.m;return this.ms.shocks.filter(n=>!e||n.region==="national"||n.region===e||n.region===tn[e]?.state).map(n=>({id:n.id,title:n.title,region:n.region,severity:n.severity,stage:t<n.startM?"warning":t<n.startM+n.months?"active":"recovery"}))}_siteExtras(e){let t=this.ms,n=this.calendar,s=t.shown,r=t.shownEnv,a=t.shownStates[e.state]||{},l=t.weather.zones[e.weatherZone],o=n.month,c=1;e.kind==="hospitality"&&(c=[1.6,1.2,1,1.05,.75,.65,.7,.7,.85,.95,1.05,1.5][o-1]),e.kind==="developer"&&(c=[.9,.75,.7,.75,.7,1.1,1.7,1.75,1.25,.8,.7,.85][o-1]*(o>=6&&o<=9?.55+.45*Math.min(1,l.snowDepth/.8):1));let h=1+1.5*(r.confC-1)-.012*(s.unemployment-s.naturalRate),u=this._shocksView(e.id).some(d=>d.stage==="active"&&d.region!=="national");return{tourism:{domestic:Ie(100*c*h*(u?.7:1),0),inbound:Ie(100*Math.sqrt(c)*r.servicesX*r.worldDemand*Math.pow(this.sim.p.e0/s.aud,.6),0)},labourSupply:Ie(qa(100+4*((a.u??s.unemployment)-s.naturalRate),85,115),0),localConfidence:Ie(t.derived.consumerConfidence+4*((a.gspGrowth??s.gdpGrowth)-s.gdpGrowth)-5*((a.u??s.unemployment)-s.unemployment)-(u?12:0),0)}}snapshot(e){let t=this.ms,n=this.calendar,s=t.shown,r=this.sim.effectivePolicy,a={date:n.date,quarter:n.quarter,monthInQuarter:n.k,season:n.season,financialYear:n.financialYear,month:t.m,provisional:t.m<0?!1:n.k<2,national:this._national()},l={};for(let p of[...Gs,"oil"])l[p]=Ie(t.basket.index[p],1);let o={programs:t.programs.slice(),companyTax:Ie(r.companyTax*100,1),gst:Ie(r.gst*100,1),alcoholExcise:Ie(r.excise??1,2),purchasesAdj:r.purchasesAdj,transfersAdj:r.transfersAdj},c=this.newsSince(t.m).map(p=>p.headline);if(e){let p=tn[e];if(!p)throw new Error("Unknown site: "+e);let y=t.shownStates[p.state]||{},g={};for(let v of p.commodities)g[v]=l[v];let m={awardWageStep:t.awardWageStep,wageGrowth:Ie(s.wageGrowth),constructionCosts:Ie(s.constructionCosts,1),energyPrice:Ie(s.energyPrice,1),fuelPrice:Ie(t.derived.fuelPrice,0),financeRate:Ie(t.derived[p.rateKey]??t.derived.businessRate)};return p.basin&&(m.waterAllocation={[p.basin]:Ie(t.weather.waterAllocation[p.basin],0)}),{...a,site:{id:p.id,title:p.title,town:p.town,state:p.state},region:{state:p.state,gsp:Ie(y.gspGrowth,1),unemployment:Ie(y.u,1),dwellingPrice:Ie(y.dwellingPrice,1),weather:Gc(t.weather,p.weatherZone),enso:t.weather.enso,iod:t.weather.iod,...this._siteExtras(p)},commodity:g,costs:m,policy:o,shocks:this._shocksView(e),headlines:c}}let h={};for(let[p,y]of Object.entries(t.shownStates))h[p]={gsp:Ie(y.gspGrowth,1),gspShare:Ie(y.gspShare,1),unemployment:Ie(y.u,1),dwellingPrice:Ie(y.dwellingPrice,1),medianPrice:Ie(y.medianPrice,0),pop:Ie(y.pop,3),popGrowth:Ie(y.popGrowth,1),weather:Gc(t.weather,$0[p])};let u={};for(let[p,y]of Object.entries(t.shownIndustries))u[p]={growth:Ie(y.growth,1),share:Ie(y.share,1),utilisation:Ie(y.utilisation,1)};let d={};for(let p of jc)d[p]=Gc(t.weather,p);let f=this.nextCalendar;return{...a,calendar:{...n.flags,monthName:n.monthName,year:n.year,rbaMeetingIn:Bc(t.m,this.opts.start),next:{date:f.date,...f.flags}},budget:{budgetGDP:Ie(s.budgetGDP),debtGDP:Ie(s.debtGDP,1),netDebtGDP:Ie(s.netDebtGDP,1),revenueGDP:Ie(s.revenueGDP,1),spendingGDP:Ie(s.spendingGDP,1),pendingBudget:t.pendingBudget?structuredClone(t.pendingBudget):null},external:{currentAccountGDP:Ie(s.currentAccountGDP),termsOfTrade:Ie(s.termsOfTrade,1),aud:Ie(s.aud,4),twi:Ie(s.twi,1)},world:{globalDemand:{china:Ie(t.derived.globalDemand.china,1),world:Ie(t.derived.globalDemand.world,1),services:Ie(t.derived.globalDemand.services,1)},worldRate:Ie(s.worldRate),riskAppetite:Ie(s.riskAppetite,1),commodityPrices:Ie(s.commodityPrices,1)},states:h,industries:u,commodity:l,weather:{enso:t.weather.enso,iod:t.weather.iod,zones:d,waterAllocation:{murray:Ie(t.weather.waterAllocation.murray,0)}},seats:{...t.seats,rbaStance:t.rbaStance,treasurerStyle:t.treasurerStyle,pendingCash:t.pendingCash},policy:o,costs:{awardWageStep:t.awardWageStep},sites:Object.fromEntries(Oc.map(p=>[p,{title:tn[p].title,town:tn[p].town,state:tn[p].state,lastReport:t.lastReports[p]||null}])),shocks:this._shocksView(),headlines:c,news:this.newsSince(t.m)}}serialize(){return{format:ud,version:dd,opts:structuredClone(this.opts),ms:structuredClone(this.ms),engine:structuredClone(this.sim.serialize())}}static deserialize(e){if(!e||e.format!==ud)throw new Error("Not an OzBot economy save.");if(e.version>dd)throw new Error("This save was made by a newer version of OzBot.");let t=Object.create(Ka.prototype);return t.opts=structuredClone(e.opts),t.ms=structuredClone(e.ms),t.sim=Or.deserialize(structuredClone(e.engine)),t}clone(){return Ka.deserialize(this.serialize())}};var tl="180";var of=0,Oh=1,lf=2;var Gh=1,nl=2,ii=3,_i=0,pn=1,si=2,Ti=0,gs=1,Ea=2,zh=3,Hh=4,cf=5,Gi=100,hf=101,uf=102,df=103,ff=104,pf=200,mf=201,gf=202,yf=203,Ao=204,Ro=205,xf=206,vf=207,_f=208,bf=209,Mf=210,wf=211,Sf=212,Ef=213,Tf=214,il=0,sl=1,rl=2,ys=3,al=4,ol=5,ll=6,cl=7,Vh=0,Af=1,Rf=2,Ai=0,Cf=1,Pf=2,If=3,hl=4,Df=5,Lf=6,kf=7;var Wh=300,Ss=301,Es=302,ul=303,dl=304,Ta=306,Co=1e3,Jn=1001,Po=1002,an=1003,Nf=1004;var Aa=1005;var yn=1006,fl=1007;var $i=1008;var Xn=1009,Xh=1010,Yh=1011,xr=1012,pl=1013,qi=1014,An=1015,vr=1016,ml=1017,gl=1018,_r=1020,$h=35902,qh=35899,Kh=1021,Zh=1022,on=1023,rr=1026,br=1027,yl=1028,xl=1029,jh=1030,vl=1031;var _l=1033,Ra=33776,Ca=33777,Pa=33778,Ia=33779,bl=35840,Ml=35841,wl=35842,Sl=35843,El=36196,Tl=37492,Al=37496,Rl=37808,Cl=37809,Pl=37810,Il=37811,Dl=37812,Ll=37813,kl=37814,Nl=37815,Fl=37816,Ul=37817,Bl=37818,Ol=37819,Gl=37820,zl=37821,Hl=36492,Vl=36494,Wl=36495,Xl=36283,Yl=36284,$l=36285,ql=36286;var jr=2300,Io=2301,To=2302,Eh=2400,Th=2401,Ah=2402;var Ff=3200,Ki=3201;var Jh=0,Uf=1,Ri="",Sn="srgb",xs="srgb-linear",Jr="linear",It="srgb";var ps=7680;var Rh=519,Bf=512,Of=513,Gf=514,Qh=515,zf=516,Hf=517,Vf=518,Wf=519,Ch=35044,Kl=35048;var eu="300 es",Hn=2e3,Qr=2001;var bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,$r=Math.PI/180,ar=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function tu(i,e){return(i%e+e)%e}function fg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pg(i,e,t){return i!==e?(t-i)/(e-i):0}function qr(i,e,t){return(1-t)*i+t*e}function mg(i,e,t,n){return qr(i,e,1-Math.exp(-t*n))}function gg(i,e=1){return e-Math.abs(tu(i,e*2)-e)}function yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _g(i,e){return i+Math.random()*(e-i)}function bg(i){return i*(.5-Math.random())}function Mg(i){i!==void 0&&(Pd=i);let e=Pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wg(i){return i*$r}function Sg(i){return i*ar}function Eg(i){return(i&i-1)===0&&i!==0}function Tg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ag(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rg(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(l*h,o*u,o*d,l*c);break;case"YZY":i.set(o*d,l*h,o*u,l*c);break;case"ZXZ":i.set(o*u,o*d,l*h,l*c);break;case"XZX":i.set(l*h,o*p,o*f,l*c);break;case"YXY":i.set(o*f,l*h,o*p,l*c);break;case"ZYZ":i.set(o*p,o*f,l*h,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ir(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var je={DEG2RAD:$r,RAD2DEG:ar,generateUUID:Ts,clamp:ft,euclideanModulo:tu,mapLinear:fg,inverseLerp:pg,lerp:qr,damp:mg,pingpong:gg,smoothstep:yg,smootherstep:xg,randInt:vg,randFloat:_g,randFloatSpread:bg,seededRandom:Mg,degToRad:wg,radToDeg:Sg,isPowerOfTwo:Eg,ceilPowerOfTwo:Tg,floorPowerOfTwo:Ag,setQuaternionFromProperEuler:Rg,normalize:dn,denormalize:ir},Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(l===0){e[t+0]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(l===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=y;return}if(u!==y||o!==d||c!==f||h!==p){let g=1-l,m=o*d+c*f+h*p+u*y,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let A=Math.sqrt(_),M=Math.atan2(A,m*v);g=Math.sin(g*M)/A,l=Math.sin(l*M)/A}let b=l*v;if(o=o*g+d*b,c=c*g+f*b,h=h*g+p*b,u=u*g+y*b,g===1-l){let A=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=A,c*=A,h*=A,u*=A}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=l*p+h*u+o*f-c*d,e[t+1]=o*p+h*d+c*u-l*f,e[t+2]=c*p+h*f+l*d-o*u,e[t+3]=h*p-l*u-o*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),d=o(n/2),f=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,l=a*e._w+n*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let o=1-l*l;if(o<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(o),h=Math.atan2(c,l),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),h=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new O,Id=new jt,at=class i{constructor(e,t,n,s,r,a,l,o,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],v=s[1],_=s[4],b=s[7],A=s[2],M=s[5],I=s[8];return r[0]=a*y+l*v+o*A,r[3]=a*g+l*_+o*M,r[6]=a*m+l*b+o*I,r[1]=c*y+h*v+u*A,r[4]=c*g+h*_+u*M,r[7]=c*m+h*b+u*I,r[2]=d*y+f*v+p*A,r[5]=d*g+f*_+p*M,r[8]=d*m+f*b+p*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*a-l*c,d=l*o-h*r,f=c*r-a*o,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(l*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*o)*y,e[5]=(s*r-l*t)*y,e[6]=f*y,e[7]=(n*o-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(th.makeScale(e,t)),this}rotate(e){return this.premultiply(th.makeRotation(-e)),this}translate(e,t){return this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},th=new at;function nu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){let i=ea("canvas");return i.style.display="block",i}var Dd={};function or(i){i in Dd||(Dd[i]=!0,console.warn(i))}function Yf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ld=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:Jr,toXYZ:Ld,fromXYZ:kd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Ld,fromXYZ:kd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var bt=Cg();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Do=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=ea("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pg=0,lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(nh(s[a].image)):r.push(nh(s[a]))}else r=nh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ig=0,ih=new O,xn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=yn,a=$i,l=on,o=Xn,c=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Ts(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Co:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Co:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Wh;xn.DEFAULT_ANISOTROPY=1;var Ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],h=o[4],u=o[8],d=o[1],f=o[5],p=o[9],y=o[2],g=o[6],m=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(f+1)/2,A=(m+1)/2,M=(h+d)/4,I=(u+y)/4,C=(p+g)/4;return _>b&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=I/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=I/r,s=C/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lo=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new xn(s);this.textures=[];let a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),no.subVectors(this.max,Gr),Xs.subVectors(e.a,Gr),Ys.subVectors(e.b,Gr),$s.subVectors(e.c,Gr),Li.subVectors(Ys,Xs),ki.subVectors($s,Ys),hs.subVectors(Xs,$s);let t=[0,-Li.z,Li.y,0,-ki.z,ki.y,0,-hs.z,hs.y,Li.z,0,-Li.x,ki.z,0,-ki.x,hs.z,0,-hs.x,-Li.y,Li.x,0,-ki.y,ki.x,0,-hs.y,hs.x,0];return!sh(t,Xs,Ys,$s,no)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,Xs,Ys,$s,no))?!1:(io.crossVectors(Li,ki),t=[io.x,io.y,io.z],sh(t,Xs,Ys,$s,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new O,new O,new O,new O,new O,new O,new O,new O],On=new O,to=new ei,Xs=new O,Ys=new O,$s=new O,Li=new O,ki=new O,hs=new O,Gr=new O,no=new O,io=new O,us=new O;function sh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let l=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),o=e.dot(us),c=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Dg=new ei,zr=new O,rh=new O,Mi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(rh)),this.expandByPoint(zr.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mi=new O,ah=new O,so=new O,Ni=new O,oh=new O,ro=new O,lh=new O,cr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ah.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(ah);let r=e.distanceTo(t)*.5,a=-this.direction.dot(so),l=Ni.dot(this.direction),o=-Ni.dot(so),c=Ni.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*o-l,d=a*l-o,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d=-r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d<=-p?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+c):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ah).addScaledVector(so,d),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){oh.subVectors(t,e),ro.subVectors(n,e),lh.crossVectors(oh,ro);let a=this.direction.dot(lh),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Ni.subVectors(this.origin,e);let o=l*this.direction.dot(ro.crossVectors(Ni,ro));if(o<0)return null;let c=l*this.direction.dot(oh.cross(Ni));if(c<0||o+c>a)return null;let h=-l*Ni.dot(lh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(e,t,n,s,r,a,l,o,c,h,u,d,f,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,h,u,d,f,p,y,g)}set(e,t,n,s,r,a,l,o,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=l*h,y=l*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-l*o,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*h,f=o*u,p=c*h,y=c*u;t[0]=d+y*l,t[4]=p*l-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=f*l-p,t[6]=y+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*h,f=o*u,p=c*h,y=c*u;t[0]=d-y*l,t[4]=-a*u,t[8]=p+f*l,t[1]=f+p*l,t[5]=a*h,t[9]=y-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=l*h,y=l*u;t[0]=o*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=o*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*c,p=l*o,y=l*c;t[0]=o*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*o,f=a*c,p=l*o,y=l*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=l*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,kg)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Fi.crossVectors(n,Mn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Fi.crossVectors(n,Mn)),Fi.normalize(),ao.crossVectors(Mn,Fi),s[0]=Fi.x,s[4]=ao.x,s[8]=Mn.x,s[1]=Fi.y,s[5]=ao.y,s[9]=Mn.y,s[2]=Fi.z,s[6]=ao.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],v=n[3],_=n[7],b=n[11],A=n[15],M=s[0],I=s[4],C=s[8],w=s[12],x=s[1],T=s[5],R=s[9],L=s[13],U=s[2],N=s[6],G=s[10],W=s[14],F=s[3],J=s[7],ae=s[11],ce=s[15];return r[0]=a*M+l*x+o*U+c*F,r[4]=a*I+l*T+o*N+c*J,r[8]=a*C+l*R+o*G+c*ae,r[12]=a*w+l*L+o*W+c*ce,r[1]=h*M+u*x+d*U+f*F,r[5]=h*I+u*T+d*N+f*J,r[9]=h*C+u*R+d*G+f*ae,r[13]=h*w+u*L+d*W+f*ce,r[2]=p*M+y*x+g*U+m*F,r[6]=p*I+y*T+g*N+m*J,r[10]=p*C+y*R+g*G+m*ae,r[14]=p*w+y*L+g*W+m*ce,r[3]=v*M+_*x+b*U+A*F,r[7]=v*I+_*T+b*N+A*J,r[11]=v*C+_*R+b*G+A*ae,r[15]=v*w+_*L+b*W+A*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15];return p*(+r*o*u-s*c*u-r*l*d+n*c*d+s*l*f-n*o*f)+y*(+t*o*f-t*c*d+r*a*d-s*a*f+s*c*h-r*o*h)+g*(+t*c*u-t*l*f-r*a*u+n*a*f+r*l*h-n*c*h)+m*(-s*l*h-t*o*u+t*l*d+s*a*u-n*a*d+n*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],v=u*g*c-y*d*c+y*o*f-l*g*f-u*o*m+l*d*m,_=p*d*c-h*g*c-p*o*f+a*g*f+h*o*m-a*d*m,b=h*y*c-p*u*c+p*l*f-a*y*f-h*l*m+a*u*m,A=p*u*o-h*y*o-p*l*d+a*y*d+h*l*g-a*u*g,M=t*v+n*_+s*b+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/M;return e[0]=v*I,e[1]=(y*d*r-u*g*r-y*s*f+n*g*f+u*s*m-n*d*m)*I,e[2]=(l*g*r-y*o*r+y*s*c-n*g*c-l*s*m+n*o*m)*I,e[3]=(u*o*r-l*d*r-u*s*c+n*d*c+l*s*f-n*o*f)*I,e[4]=_*I,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*I,e[6]=(p*o*r-a*g*r-p*s*c+t*g*c+a*s*m-t*o*m)*I,e[7]=(a*d*r-h*o*r+h*s*c-t*d*c-a*s*f+t*o*f)*I,e[8]=b*I,e[9]=(p*u*r-h*y*r-p*n*f+t*y*f+h*n*m-t*u*m)*I,e[10]=(a*y*r-p*l*r+p*n*c-t*y*c-a*n*m+t*l*m)*I,e[11]=(h*l*r-a*u*r-h*n*c+t*u*c+a*n*f-t*l*f)*I,e[12]=A*I,e[13]=(h*y*s-p*u*s+p*n*d-t*y*d-h*n*g+t*u*g)*I,e[14]=(p*l*s-a*y*s-p*n*o+t*y*o+a*n*g-t*l*g)*I,e[15]=(a*u*s-h*l*s+h*n*o-t*u*o-a*n*d+t*l*d)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,u=l+l,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,m=l*u,v=o*c,_=o*h,b=o*u,A=n.x,M=n.y,I=n.z;return s[0]=(1-(y+m))*A,s[1]=(f+b)*A,s[2]=(p-_)*A,s[3]=0,s[4]=(f-b)*M,s[5]=(1-(d+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+_)*I,s[9]=(g-v)*I,s[10]=(1-(d+y))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=qs.set(s[0],s[1],s[2]).length(),a=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let c=1/r,h=1/a,u=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,a,l=Hn,o=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(o)p=r/(a-r),y=a*r/(a-r);else if(l===Hn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===Qr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Hn,o=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(o)p=1/(a-r),y=a/(a-r);else if(l===Hn)p=-2/(a-r),y=-(a+r)/(a-r);else if(l===Qr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new O,Gn=new Et,Lg=new O(0,0,0),kg=new O(1,1,1),Fi=new O,ao=new O,Mn=new O,Nd=new Et,Fd=new jt,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ng=0,Ud=new O,Ks=new jt,gi=new Et,oo=new O,Hr=new O,Fg=new O,Ug=new jt,Bd=new O(1,0,0),Od=new O(0,1,0),Gd=new O(0,0,1),zd={type:"added"},Bg={type:"removed"},Zs={type:"childadded",child:null},ch={type:"childremoved",child:null},Jt=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Vn,n=new jt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new at}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Hr,oo,this.up):gi.lookAt(oo,Hr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(gi),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),ch.child=e,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new O(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new O,yi=new O,hh=new O,xi=new O,js=new O,Js=new O,Hd=new O,uh=new O,dh=new O,fh=new O,ph=new Ut,mh=new Ut,gh=new Ut,Oi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),yi.subVectors(n,t),hh.subVectors(e,t);let a=zn.dot(zn),l=zn.dot(yi),o=zn.dot(hh),c=yi.dot(yi),h=yi.dot(hh),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*o-l*h)*d,p=(a*h-l*o)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,xi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,xi.x),o.addScaledVector(a,xi.y),o.addScaledVector(l,xi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(e,t),mh.fromBufferAttribute(e,n),gh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ph,r.x),a.addScaledVector(mh,r.y),a.addScaledVector(gh,r.z),a}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),yi.subVectors(e,t),zn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),zn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;js.subVectors(s,n),Js.subVectors(r,n),uh.subVectors(e,n);let o=js.dot(uh),c=Js.dot(uh);if(o<=0&&c<=0)return t.copy(n);dh.subVectors(e,s);let h=js.dot(dh),u=Js.dot(dh);if(h>=0&&u<=h)return t.copy(s);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0)return a=o/(o-h),t.copy(n).addScaledVector(js,a);fh.subVectors(e,r);let f=js.dot(fh),p=Js.dot(fh);if(p>=0&&f<=p)return t.copy(r);let y=f*c-o*p;if(y<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(Js,l);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Hd.subVectors(r,s),l=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Hd,l);let m=1/(g+y+d);return a=y*m,l=d*m,t.copy(n).addScaledVector(js,a).addScaledVector(Js,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},lo={h:0,s:0,l:0};function yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=tu(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yh(a,r,e+1/3),this.g=yh(a,r,e),this.b=yh(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let n=$f[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return bt.workingToColorSpace(sn.copy(this),e),Math.round(ft(sn.r*255,0,255))*65536+Math.round(ft(sn.g*255,0,255))*256+Math.round(ft(sn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Sn){bt.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(lo);let n=qr(Ui.h,lo.h,t),s=qr(Ui.s,lo.s,t),r=qr(Ui.l,lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new ge;ge.NAMES=$f;var Og=0,wi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=gs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Ro,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Ro&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wn=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new O,co=new Me,Gg=0,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ch,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ir(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ir(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ir(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ir(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ir(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ch&&(e.usage=this.usage),e}};var na=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zg=0,Dn=new Et,xh=new Jt,Qs=new O,wn=new ei,Vr=new ei,$t=new O,Rt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nu(e)?ia:na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return xh.lookAt(e),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Vr.setFromBufferAttribute(l),this.morphTargetsRelative?($t.addVectors(wn.min,Vr.min),wn.expandByPoint($t),$t.addVectors(wn.max,Vr.max),wn.expandByPoint($t)):(wn.expandByPoint(Vr.min),wn.expandByPoint(Vr.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)$t.fromBufferAttribute(l,c),o&&(Qs.fromBufferAttribute(e,c),$t.add(Qs)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),l=[],o=[];for(let C=0;C<n.count;C++)l[C]=new O,o[C]=new O;let c=new O,h=new O,u=new O,d=new Me,f=new Me,p=new Me,y=new O,g=new O;function m(C,w,x){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let T=1/(f.x*p.y-p.x*f.y);isFinite(T)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(T),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(T),l[C].add(y),l[w].add(y),l[x].add(y),o[C].add(g),o[w].add(g),o[x].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,w=v.length;C<w;++C){let x=v[C],T=x.start,R=x.count;for(let L=T,U=T+R;L<U;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new O,b=new O,A=new O,M=new O;function I(C){A.fromBufferAttribute(s,C),M.copy(A);let w=l[C];_.copy(w),_.sub(A.multiplyScalar(A.dot(w))).normalize(),b.crossVectors(M,w);let T=b.dot(o[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,T)}for(let C=0,w=v.length;C<w;++C){let x=v[C],T=x.start,R=x.count;for(let L=T,U=T+R;L<U;L+=3)I(e.getX(L+0)),I(e.getX(L+1)),I(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,l=new O,o=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),f=0,p=0;for(let y=0,g=o.length;y<g;y++){l.isInterleavedBufferAttribute?f=o[y]*l.data.stride+l.offset:f=o[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new Et,ds=new cr,ho=new Mi,Wd=new O,uo=new O,fo=new O,po=new O,vh=new O,mo=new O,Xd=new O,go=new O,Tt=class extends Jt{constructor(e=new Rt,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){mo.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=l[o],u=r[o];h!==0&&(vh.fromBufferAttribute(u,e),a?mo.addScaledVector(vh,h):mo.addScaledVector(vh.sub(t),h))}t.add(mo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(ho.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ho,Wd)===null||ds.origin.distanceToSquared(Wd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,A=_;b<A;b+=3){let M=l.getX(b),I=l.getX(b+1),C=l.getX(b+2);s=yo(this,m,e,n,c,h,u,M,I,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=l.getX(g),_=l.getX(g+1),b=l.getX(g+2);s=yo(this,a,e,n,c,h,u,v,_,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,A=_;b<A;b+=3){let M=b,I=b+1,C=b+2;s=yo(this,m,e,n,c,h,u,M,I,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=g,_=g+1,b=g+2;s=yo(this,a,e,n,c,h,u,v,_,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Hg(i,e,t,n,s,r,a,l){let o;if(e.side===pn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===_i,l),o===null)return null;go.copy(l),go.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(go);return c<t.near||c>t.far?null:{distance:c,point:go.clone(),object:i}}function yo(i,e,t,n,s,r,a,l,o,c){i.getVertexPosition(l,uo),i.getVertexPosition(o,fo),i.getVertexPosition(c,po);let h=Hg(i,e,t,n,uo,fo,po,Xd);if(h){let u=new O;Oi.getBarycoord(Xd,uo,fo,po,u),s&&(h.uv=Oi.getInterpolatedAttribute(s,l,o,c,u,new Me)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,l,o,c,u,new Me)),a&&(h.normal=Oi.getInterpolatedAttribute(a,l,o,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new O,materialIndex:0};Oi.getNormal(uo,fo,po,d.normal),h.face=d,h.barycoord=u}return h}var Gt=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function p(y,g,m,v,_,b,A,M,I,C,w){let x=b/I,T=A/C,R=b/2,L=A/2,U=M/2,N=I+1,G=C+1,W=0,F=0,J=new O;for(let ae=0;ae<G;ae++){let ce=ae*T-L;for(let ye=0;ye<N;ye++){let Ne=ye*x-R;J[y]=Ne*v,J[g]=ce*_,J[m]=U,c.push(J.x,J.y,J.z),J[y]=0,J[g]=0,J[m]=M>0?1:-1,h.push(J.x,J.y,J.z),u.push(ye/I),u.push(1-ae/C),W+=1}}for(let ae=0;ae<C;ae++)for(let ce=0;ce<I;ce++){let ye=d+ce+N*ae,Ne=d+ce+N*(ae+1),be=d+(ce+1)+N*(ae+1),oe=d+(ce+1)+N*ae;o.push(ye,Ne,oe),o.push(Ne,be,oe),F+=6}l.addGroup(f,F,w),f+=F,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function As(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=As(i[t]);for(let s in n)e[s]=n[s]}return e}function Vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function iu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var qf={clone:As,merge:ln},Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=Vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},sa=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new O,Yd=new Me,$d=new Me,rn=class extends sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Yd,$d),t.subVectors($d,Yd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},er=-90,tr=1,No=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new rn(er,tr,e,t);r.layers=this.layers,this.add(r);let a=new rn(er,tr,e,t);a.layers=this.layers,this.add(a);let l=new rn(er,tr,e,t);l.layers=this.layers,this.add(l);let o=new rn(er,tr,e,t);o.layers=this.layers,this.add(o);let c=new rn(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,l),e.setRenderTarget(n,3,s),e.render(t,o),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ra=class extends xn{constructor(e=[],t=Ss,n,s,r,a,l,o,c,h){super(e,t,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fo=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ti});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),l=t.minFilter;return t.minFilter===$i&&(t.minFilter=yn),new No(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Bt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var aa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oa=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var zi=class extends xn{constructor(e=null,t=1,n=1,s,r,a,l,o,c=an,h=an,u,d){super(null,a,l,o,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class extends rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new Et,qd=new Et,xo=[],Kd=new ei,$g=new Et,Wr=new Tt,Xr=new Mi,Si=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Kd.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(Kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Xr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),e.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),qd.multiplyMatrices(n,nr),Wr.matrixWorld=qd,Wr.raycast(e,xo);for(let a=0,l=xo.length;a<l;a++){let o=xo[a];o.instanceId=r,o.object=this,t.push(o)}xo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(s*this.count),s,this.count,yl,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;r[o]=l,r.set(n,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_h=new O,qg=new O,Kg=new at,Ln=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_h.subVectors(n,t).cross(qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_h),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kg.getNormalMatrix(e),s=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Mi,Zg=new Me(.5,.5),vo=new O,dr=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],v=r[12],_=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-p,A-v).normalize(),s[1].setComponents(c+a,f+h,m+p,A+v).normalize(),s[2].setComponents(c+l,f+u,m+y,A+_).normalize(),s[3].setComponents(c-l,f-u,m-y,A-_).normalize(),n)s[4].setComponents(o,d,g,b).normalize(),s[5].setComponents(c-o,f-d,m-g,A-b).normalize();else if(s[4].setComponents(c-o,f-d,m-g,A-b).normalize(),t===Hn)s[5].setComponents(c+o,f+d,m+g,A+b).normalize();else if(t===Qr)s[5].setComponents(o,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Zg.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vo.x=s.normal.x>0?e.max.x:e.min.x,vo.y=s.normal.y>0?e.max.y:e.min.y,vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Uo=class extends wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zd=new Et,Ph=new cr,_o=new Mi,bo=new O,la=class extends Jt{constructor(e=new Rt,t=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;Zd.copy(s).invert(),Ph.copy(e.ray).applyMatrix4(Zd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);bo.fromBufferAttribute(u,g),jd(bo,g,o,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)bo.fromBufferAttribute(u,p),jd(bo,p,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function jd(i,e,t,n,s,r,a){let l=Ph.distanceSqToPoint(i);if(l<t){let o=new O;Ph.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ca=class extends xn{constructor(e,t,n=qi,s,r,a,l=an,o=an,c,h=rr,u=1){if(h!==rr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ha=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ot=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=n/2,m=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function v(){let b=new O,A=new O,M=0,I=(t-e)/n;for(let C=0;C<=r;C++){let w=[],x=C/r,T=x*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,U=L*o+l,N=Math.sin(U),G=Math.cos(U);A.x=T*N,A.y=-x*n+g,A.z=T*G,u.push(A.x,A.y,A.z),b.set(N,I,G).normalize(),d.push(b.x,b.y,b.z),f.push(L,1-x),w.push(p++)}y.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let x=y[w][C],T=y[w+1][C],R=y[w+1][C+1],L=y[w][C+1];(e>0||w!==0)&&(h.push(x,T,L),M+=3),(t>0||w!==r-1)&&(h.push(T,R,L),M+=3)}c.addGroup(m,M,0),m+=M}function _(b){let A=p,M=new Me,I=new O,C=0,w=b===!0?e:t,x=b===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*x,0),d.push(0,x,0),f.push(.5,.5),p++;let T=p;for(let R=0;R<=s;R++){let U=R/s*o+l,N=Math.cos(U),G=Math.sin(U);I.x=w*G,I.y=g*x,I.z=w*N,u.push(I.x,I.y,I.z),d.push(0,x,0),M.x=N*.5+.5,M.y=G*.5*x+.5,f.push(M.x,M.y),p++}for(let R=0;R<s;R++){let L=A+R,U=T+R;b===!0?h.push(U,U+1,L):h.push(U+1,U,L),C+=3}c.addGroup(m,C,b===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mt=class i extends ot{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fr=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let _=new O,b=new O,A=new O;for(let M=0;M<t.length;M+=3)f(t[M+0],_),f(t[M+1],b),f(t[M+2],A),o(_,b,A,v)}function o(v,_,b,A){let M=A+1,I=[];for(let C=0;C<=M;C++){I[C]=[];let w=v.clone().lerp(b,C/M),x=_.clone().lerp(b,C/M),T=M-C;for(let R=0;R<=T;R++)R===0&&C===M?I[C][R]=w:I[C][R]=w.clone().lerp(x,R/T)}for(let C=0;C<M;C++)for(let w=0;w<2*(M-C)-1;w++){let x=Math.floor(w/2);w%2===0?(d(I[C][x+1]),d(I[C+1][x]),d(I[C][x])):(d(I[C][x+1]),d(I[C+1][x+1]),d(I[C+1][x]))}}function c(v){let _=new O;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(v),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let v=new O;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let b=g(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(b,1-A)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let _=a[v+0],b=a[v+2],A=a[v+4],M=Math.max(_,b,A),I=Math.min(_,b,A);M>.9&&I<.1&&(_<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let b=v*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function p(){let v=new O,_=new O,b=new O,A=new O,M=new Me,I=new Me,C=new Me;for(let w=0,x=0;w<r.length;w+=9,x+=6){v.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),M.set(a[x+0],a[x+1]),I.set(a[x+2],a[x+3]),C.set(a[x+4],a[x+5]),A.copy(v).add(_).add(b).divideScalar(3);let T=g(A);y(M,x+0,v,T),y(I,x+2,_,T),y(C,x+4,b,T)}}function y(v,_,b,A){A<0&&v.x===1&&(a[_]=v.x-1),b.x===0&&b.z===0&&(a[_]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Vi=class i extends fr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new Me:new O);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],l=new O,o=new Et;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pr=class extends En{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,f=c-this.aY;o=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bo=class extends pr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,u){let d=(a-r)/c-(l-r)/(c+h)+(l-a)/h,f=(l-a)/h-(o-a)/(h+u)+(o-l)/u;d*=h,f*=h,s(a,l,d,f)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var Mo=new O,bh=new su,Mh=new su,wh=new su,Oo=class extends En{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(Mo.subVectors(s[0],s[1]).add(s[0]),c=Mo);let u=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),bh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,g),Mh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,g),wh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Mh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(bh.calc(o),Mh.calc(o),wh.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function jg(i,e){let t=1-i;return t*t*e}function Jg(i,e){return 2*(1-i)*i*e}function Qg(i,e){return i*i*e}function Kr(i,e,t,n){return jg(i,e)+Jg(i,t)+Qg(i,n)}function ey(i,e){let t=1-i;return t*t*t*e}function ty(i,e){let t=1-i;return 3*t*t*i*e}function ny(i,e){return 3*(1-i)*i*i*e}function iy(i,e){return i*i*i*e}function Zr(i,e,t,n,s){return ey(i,e)+ty(i,t)+ny(i,n)+iy(i,s)}var ua=class extends En{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Zr(e,s.x,r.x,a.x,l.x),Zr(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Go=class extends En{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Zr(e,s.x,r.x,a.x,l.x),Zr(e,s.y,r.y,a.y,l.y),Zr(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends En{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends En{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends En{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(e,s.x,r.x,a.x),Kr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends En{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(e,s.x,r.x,a.x),Kr(e,s.y,r.y,a.y),Kr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Jd(l,o.x,c.x,h.x,u.x),Jd(l,o.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Ih=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:Oo,CubicBezierCurve:ua,CubicBezierCurve3:Go,EllipseCurve:pr,LineCurve:da,LineCurve3:zo,QuadraticBezierCurve:fa,QuadraticBezierCurve3:Ho,SplineCurve:pa}),Vo=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ih[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ih[s.type]().fromJSON(s))}return this}},ma=class extends Vo{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new da(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new fa(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new ua(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new pr(e,t,n,s,r,a,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wi=class extends ma{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ma().fromJSON(s))}return this}};function sy(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=cy(i,e,r,t)),i.length>80*t){l=1/0,o=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<l&&(l=f),p<o&&(o=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return ga(r,a,t,l,o,c,0),a}function Kf(i,e,t,n,s){let r;if(s===_y(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Qd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Qd(a/n|0,i[a],i[a+1],r);return r&&mr(r,r.next)&&(xa(r),r=r.next),r}function vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(mr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ga(i,e,t,n,s,r,a){if(!i)return;!a&&r&&py(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?ay(i,n,s,r):ry(i)){e.push(o.i,i.i,c.i),xa(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=oy(vs(i),e),ga(i,e,t,n,s,r,2)):a===2&&ly(i,e,t,n,s,r):ga(vs(i),e,t,n,s,r,1);break}}}function ry(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(l,o,c),d=Math.max(s,r,a),f=Math.max(l,o,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Yr(s,l,r,o,a,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ay(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ft(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(l,o,c),p=Math.min(h,u,d),y=Math.max(l,o,c),g=Math.max(h,u,d),m=Dh(f,p,e,t,n),v=Dh(y,g,e,t,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=m&&b&&b.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Yr(l,h,o,u,c,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Yr(l,h,o,u,c,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Yr(l,h,o,u,c,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Yr(l,h,o,u,c,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function oy(i,e){let t=i;do{let n=t.prev,s=t.next.next;!mr(n,s)&&jf(n,t,t.next,s)&&ya(n,s)&&ya(s,n)&&(e.push(n.i,t.i,s.i),xa(t),xa(t.next),t=i=s),t=t.next}while(t!==i);return vs(t)}function ly(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&yy(a,l)){let o=Jf(a,l);a=vs(a,a.next),o=vs(o,o.next),ga(a,e,t,n,s,r,0),ga(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function cy(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=Kf(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(gy(c))}s.sort(hy);for(let r=0;r<s.length;r++)t=uy(s[r],t);return t}function hy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function uy(i,e){let t=dy(i,e);if(!t)return e;let n=Jf(t,i);return vs(n,n.next),vs(t,t.next)}function dy(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(mr(i,t))return t;do{if(mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&Zf(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ya(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&fy(a,t)))&&(a=t,h=u)}t=t.next}while(t!==l);return a}function fy(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function py(i,e,t,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,my(s)}function my(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zf(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function Yr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&Zf(i,e,t,n,s,r,a,l)}function yy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xy(i,e)&&(ya(i,e)&&ya(e,i)&&vy(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||mr(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function mr(i,e){return i.x===e.x&&i.y===e.y}function jf(i,e,t,n){let s=So(Ft(i,e,t)),r=So(Ft(i,e,n)),a=So(Ft(t,n,i)),l=So(Ft(t,n,e));return!!(s!==r&&a!==l||s===0&&wo(i,t,e)||r===0&&wo(i,n,e)||a===0&&wo(t,i,n)||l===0&&wo(t,e,n))}function wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function So(i){return i>0?1:i<0?-1:0}function xy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ya(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function vy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jf(i,e){let t=Lh(i.i,i.x,i.y),n=Lh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qd(i,e,t,n){let s=Lh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _y(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kh=class{static triangulate(e,t,n=2){return sy(e,t,n)}},ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ef(e),tf(n,e);let a=e.length;t.forEach(ef);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,tf(n,t[o]);let l=kh.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function ef(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function tf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var _s=class i extends Rt{constructor(e=new Wi([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:by,_,b=!1,A,M,I,C;m&&(_=m.getSpacedPoints(h),b=!0,d=!1,A=m.computeFrenetFrames(h,!1),M=new O,I=new O,C=new O),d||(g=0,f=0,p=0,y=0);let w=l.extractPoints(c),x=w.shape,T=w.holes;if(!ms.isClockWise(x)){x=x.reverse();for(let ee=0,te=T.length;ee<te;ee++){let Z=T[ee];ms.isClockWise(Z)&&(T[ee]=Z.reverse())}}function L(ee){let Z=10000000000000001e-36,Q=ee[0];for(let le=1;le<=ee.length;le++){let de=le%ee.length,_e=ee[de],ke=_e.x-Q.x,We=_e.y-Q.y,E=ke*ke+We*We,S=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(Q.x),Math.abs(Q.y)),H=Z*S*S;if(E<=H){ee.splice(de,1),le--;continue}Q=_e}}L(x),T.forEach(L);let U=T.length,N=x;for(let ee=0;ee<U;ee++){let te=T[ee];x=x.concat(te)}function G(ee,te,Z){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(te,Z)}let W=x.length;function F(ee,te,Z){let Q,le,de,_e=ee.x-te.x,ke=ee.y-te.y,We=Z.x-ee.x,E=Z.y-ee.y,S=_e*_e+ke*ke,H=_e*E-ke*We;if(Math.abs(H)>Number.EPSILON){let P=Math.sqrt(S),X=Math.sqrt(We*We+E*E),q=te.x-ke/P,ue=te.y+_e/P,he=Z.x-E/X,we=Z.y+We/X,Pe=((he-q)*E-(we-ue)*We)/(_e*E-ke*We);Q=q+_e*Pe-ee.x,le=ue+ke*Pe-ee.y;let fe=Q*Q+le*le;if(fe<=2)return new Me(Q,le);de=Math.sqrt(fe/2)}else{let P=!1;_e>Number.EPSILON?We>Number.EPSILON&&(P=!0):_e<-Number.EPSILON?We<-Number.EPSILON&&(P=!0):Math.sign(ke)===Math.sign(E)&&(P=!0),P?(Q=-ke,le=_e,de=Math.sqrt(S)):(Q=_e,le=ke,de=Math.sqrt(S/2))}return new Me(Q/de,le/de)}let J=[];for(let ee=0,te=N.length,Z=te-1,Q=ee+1;ee<te;ee++,Z++,Q++)Z===te&&(Z=0),Q===te&&(Q=0),J[ee]=F(N[ee],N[Z],N[Q]);let ae=[],ce,ye=J.concat();for(let ee=0,te=U;ee<te;ee++){let Z=T[ee];ce=[];for(let Q=0,le=Z.length,de=le-1,_e=Q+1;Q<le;Q++,de++,_e++)de===le&&(de=0),_e===le&&(_e=0),ce[Q]=F(Z[Q],Z[de],Z[_e]);ae.push(ce),ye=ye.concat(ce)}let Ne;if(g===0)Ne=ms.triangulateShape(N,T);else{let ee=[],te=[];for(let Z=0;Z<g;Z++){let Q=Z/g,le=f*Math.cos(Q*Math.PI/2),de=p*Math.sin(Q*Math.PI/2)+y;for(let _e=0,ke=N.length;_e<ke;_e++){let We=G(N[_e],J[_e],de);De(We.x,We.y,-le),Q===0&&ee.push(We)}for(let _e=0,ke=U;_e<ke;_e++){let We=T[_e];ce=ae[_e];let E=[];for(let S=0,H=We.length;S<H;S++){let P=G(We[S],ce[S],de);De(P.x,P.y,-le),Q===0&&E.push(P)}Q===0&&te.push(E)}}Ne=ms.triangulateShape(ee,te)}let be=Ne.length,oe=p+y;for(let ee=0;ee<W;ee++){let te=d?G(x[ee],ye[ee],oe):x[ee];b?(I.copy(A.normals[0]).multiplyScalar(te.x),M.copy(A.binormals[0]).multiplyScalar(te.y),C.copy(_[0]).add(I).add(M),De(C.x,C.y,C.z)):De(te.x,te.y,0)}for(let ee=1;ee<=h;ee++)for(let te=0;te<W;te++){let Z=d?G(x[te],ye[te],oe):x[te];b?(I.copy(A.normals[ee]).multiplyScalar(Z.x),M.copy(A.binormals[ee]).multiplyScalar(Z.y),C.copy(_[ee]).add(I).add(M),De(C.x,C.y,C.z)):De(Z.x,Z.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let te=ee/g,Z=f*Math.cos(te*Math.PI/2),Q=p*Math.sin(te*Math.PI/2)+y;for(let le=0,de=N.length;le<de;le++){let _e=G(N[le],J[le],Q);De(_e.x,_e.y,u+Z)}for(let le=0,de=T.length;le<de;le++){let _e=T[le];ce=ae[le];for(let ke=0,We=_e.length;ke<We;ke++){let E=G(_e[ke],ce[ke],Q);b?De(E.x,E.y+_[h-1].y,_[h-1].x+Z):De(E.x,E.y,u+Z)}}}$(),ie();function $(){let ee=s.length/3;if(d){let te=0,Z=W*te;for(let Q=0;Q<be;Q++){let le=Ne[Q];B(le[2]+Z,le[1]+Z,le[0]+Z)}te=h+g*2,Z=W*te;for(let Q=0;Q<be;Q++){let le=Ne[Q];B(le[0]+Z,le[1]+Z,le[2]+Z)}}else{for(let te=0;te<be;te++){let Z=Ne[te];B(Z[2],Z[1],Z[0])}for(let te=0;te<be;te++){let Z=Ne[te];B(Z[0]+W*h,Z[1]+W*h,Z[2]+W*h)}}n.addGroup(ee,s.length/3-ee,0)}function ie(){let ee=s.length/3,te=0;xe(N,te),te+=N.length;for(let Z=0,Q=T.length;Z<Q;Z++){let le=T[Z];xe(le,te),te+=le.length}n.addGroup(ee,s.length/3-ee,1)}function xe(ee,te){let Z=ee.length;for(;--Z>=0;){let Q=Z,le=Z-1;le<0&&(le=ee.length-1);for(let de=0,_e=h+g*2;de<_e;de++){let ke=W*de,We=W*(de+1),E=te+Q+ke,S=te+le+ke,H=te+le+We,P=te+Q+We;pe(E,S,H,P)}}}function De(ee,te,Z){o.push(ee),o.push(te),o.push(Z)}function B(ee,te,Z){Te(ee),Te(te),Te(Z);let Q=s.length/3,le=v.generateTopUV(n,s,Q-3,Q-2,Q-1);k(le[0]),k(le[1]),k(le[2])}function pe(ee,te,Z,Q){Te(ee),Te(te),Te(Q),Te(te),Te(Z),Te(Q);let le=s.length/3,de=v.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);k(de[0]),k(de[1]),k(de[3]),k(de[1]),k(de[2]),k(de[3])}function Te(ee){s.push(o[ee*3+0]),s.push(o[ee*3+1]),s.push(o[ee*3+2])}function k(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return My(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ih[s.type]().fromJSON(s)),new i(n,e.options)}},by={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(l,o),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new Me(a,1-o),new Me(c,1-u),new Me(d,1-p),new Me(y,1-m)]:[new Me(l,1-o),new Me(h,1-u),new Me(f,1-p),new Me(g,1-m)]}};function My(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zt=class i extends fr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ei=class i extends Rt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/t,u=new O,d=new Me,f=new O,p=new O,y=new O,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.normalize(),o.push(f.x,f.y,f.z);break;case e.length-1:o.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),o.push(f.x,f.y,f.z),y.copy(p)}for(let v=0;v<=t;v++){let _=n+v*h*s,b=Math.sin(_),A=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*b,u.y=e[M].y,u.z=e[M].x*A,a.push(u.x,u.y,u.z),d.x=v/t,d.y=M/(e.length-1),l.push(d.x,d.y);let I=o[3*M+0]*b,C=o[3*M+1],w=o[3*M+0]*A;c.push(I,C,w)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let b=_+v*e.length,A=b,M=b+e.length,I=b+e.length+1,C=b+1;r.push(A,M,C),r.push(I,C,M)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(l,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},gr=class i extends fr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},bs=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,u=e/l,d=t/o,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let _=0;_<c;_++){let b=_*u-r;p.push(b,-v,0),y.push(0,0,1),g.push(_/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let v=0;v<l;v++){let _=v+c*m,b=v+c*(m+1),A=v+1+c*(m+1),M=v+1+c*m;f.push(_,b,M),f.push(b,A,M)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},va=class i extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],c=[],h=[],u=e,d=(t-e)/s,f=new O,p=new Me;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),o.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let v=m+g,_=v,b=v+n+1,A=v+n+2,M=v+1;l.push(_,b,M),l.push(b,A,M)}}this.setIndex(l),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qt=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new O,d=new O,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,b=0;m===0&&a===0?b=.5/t:m===n&&o===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let M=A/t;u.x=-e*Math.cos(s+M*r)*Math.sin(a+_*l),u.y=e*Math.cos(a+_*l),u.z=e*Math.sin(s+M*r)*Math.sin(a+_*l),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(M+b,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=h[m][v+1],b=h[m][v],A=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&f.push(_,b,M),(m!==n-1||o<Math.PI)&&f.push(b,A,M)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ti=class i extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],o=[],c=[],h=new O,u=new O,d=new O;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let y=p/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(y),u.y=(e+t*Math.cos(g))*Math.sin(y),u.z=t*Math.sin(g),l.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),o.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let y=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,v=(s+1)*f+p;a.push(y,g,v),a.push(g,m,v)}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var kt=class extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ni=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wo=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Eo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Th:r=e,l=2*t-n;break;case Ah:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Th:a=e,o=2*n-t;break;case Ah:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*y+.5*p,b=f*g-f*y;for(let A=0;A!==l;++A)r[A]=m*a[h+A]+v*a[c+A]+_*a[o+A]+b*a[u+A];return r}},Yo=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*u+a[o+d]*h;return r}},$o=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Eo(t,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Eo(e.times,Array),values:Eo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&wy(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let u=l*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let u=l*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Io;var Xi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=jr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};qo.prototype.ValueTypeName="color";var Ko=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Ko.prototype.ValueTypeName="number";var Zo=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)jt.slerpFlat(r,0,a,c-l,a,c,o);return r}},_a=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=jr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="vector";var Jo=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qf=new Jo,Qo=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ma=class extends ba{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sh=new Et,nf=new O,sf=new O,Nh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(nf),sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sf),t.updateMatrixWorld(),Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var wa=class extends sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fh=class extends Nh{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var el=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Sa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var ru="\\[\\]\\.:\\/",Sy=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",Ey="[^"+ru.replace("\\.","")+"]",Ty=/((?:WC+[\/:])*)/.source.replace("WC",au),Ay=/(WCOD+)?/.source.replace("WCOD",Ey),Ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Py=new RegExp("^"+Ty+Ay+Ry+Cy+"$"),Iy=["material","materials","bones","map"],Uh=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sy,"")}static parseTrackName(e){let t=Py.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Iy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Uh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _w=new Float32Array(1);var rf=new Et,ws=class{constructor(e,t,n=0,s=1/0){this.ray=new cr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(e,t=!0,n=[]){return Bh(e,this,n,t),n.sort(af),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bh(e[s],this,n,t);return n.sort(af),n}};function af(i,e){return i.distance-e.distance}function Bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Bh(r[a],e,t,!0)}}function ou(i,e,t,n){let s=Dy(n);switch(t){case Kh:return i*e;case yl:return i*e/s.components*s.byteLength;case xl:return i*e/s.components*s.byteLength;case jh:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case Zh:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case bl:case wl:return Math.max(i,8)*Math.max(e,8)/2;case El:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xl:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $l:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dy(i){switch(i){case Xn:case Xh:return{byteLength:1,components:1};case xr:case Yh:case vr:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case qi:case pl:case An:return{byteLength:4,components:1};case $h:case qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);function wp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function By(i){let e=new WeakMap;function t(l,o){let c=l.array,h=l.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(o,d),i.bufferData(o,c,h),l.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,o,c){let h=o.array,u=o.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=e.get(l);o&&(i.deleteBuffer(o.buffer),e.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:s,remove:r,update:a}}var Oy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gy=`#ifdef USE_ALPHAHASH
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
#endif`,zy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xy=`#ifdef USE_AOMAP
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
#endif`,Yy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$y=`#ifdef USE_BATCHING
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
#endif`,qy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ky=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jy=`#ifdef USE_IRIDESCENCE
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
#endif`,Qy=`#ifdef USE_BUMPMAP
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l1=`#define PI 3.141592653589793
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
} // validated`,c1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h1=`vec3 transformedNormal = objectNormal;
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
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m1="gl_FragColor = linearToOutputTexel( gl_FragColor );",g1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T1=`#ifdef USE_GRADIENTMAP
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
}`,A1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P1=`uniform bool receiveShadow;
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
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,D1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F1=`PhysicalMaterial material;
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
#endif`,U1=`struct PhysicalMaterial {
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
}`,B1=`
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
#endif`,O1=`#if defined( RE_IndirectDiffuse )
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
#endif`,G1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q1=`#if defined( USE_POINTS_UV )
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
#endif`,K1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,Yx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ev=`#define LAMBERT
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
}`,tv=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,rv=`#define NORMAL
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
}`,av=`#define PHONG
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
}`,ov=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,hv=`#define TOON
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
}`,uv=`#define TOON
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
}`,dv=`uniform float size;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Oy,alphahash_pars_fragment:Gy,alphamap_fragment:zy,alphamap_pars_fragment:Hy,alphatest_fragment:Vy,alphatest_pars_fragment:Wy,aomap_fragment:Xy,aomap_pars_fragment:Yy,batching_pars_vertex:$y,batching_vertex:qy,begin_vertex:Ky,beginnormal_vertex:Zy,bsdfs:jy,iridescence_fragment:Jy,bumpmap_pars_fragment:Qy,clipping_planes_fragment:e1,clipping_planes_pars_fragment:t1,clipping_planes_pars_vertex:n1,clipping_planes_vertex:i1,color_fragment:s1,color_pars_fragment:r1,color_pars_vertex:a1,color_vertex:o1,common:l1,cube_uv_reflection_fragment:c1,defaultnormal_vertex:h1,displacementmap_pars_vertex:u1,displacementmap_vertex:d1,emissivemap_fragment:f1,emissivemap_pars_fragment:p1,colorspace_fragment:m1,colorspace_pars_fragment:g1,envmap_fragment:y1,envmap_common_pars_fragment:x1,envmap_pars_fragment:v1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:I1,envmap_vertex:b1,fog_vertex:M1,fog_pars_vertex:w1,fog_fragment:S1,fog_pars_fragment:E1,gradientmap_pars_fragment:T1,lightmap_pars_fragment:A1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:C1,lights_pars_begin:P1,lights_toon_fragment:D1,lights_toon_pars_fragment:L1,lights_phong_fragment:k1,lights_phong_pars_fragment:N1,lights_physical_fragment:F1,lights_physical_pars_fragment:U1,lights_fragment_begin:B1,lights_fragment_maps:O1,lights_fragment_end:G1,logdepthbuf_fragment:z1,logdepthbuf_pars_fragment:H1,logdepthbuf_pars_vertex:V1,logdepthbuf_vertex:W1,map_fragment:X1,map_pars_fragment:Y1,map_particle_fragment:$1,map_particle_pars_fragment:q1,metalnessmap_fragment:K1,metalnessmap_pars_fragment:Z1,morphinstance_vertex:j1,morphcolor_vertex:J1,morphnormal_vertex:Q1,morphtarget_pars_vertex:ex,morphtarget_vertex:tx,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ax,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:dx,packing:fx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:yx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:bx,shadowmap_vertex:Mx,shadowmask_pars_fragment:wx,skinbase_vertex:Sx,skinning_pars_vertex:Ex,skinning_vertex:Tx,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Px,tonemapping_pars_fragment:Ix,transmission_fragment:Dx,transmission_pars_fragment:Lx,uv_pars_fragment:kx,uv_pars_vertex:Nx,uv_vertex:Fx,worldpos_vertex:Ux,background_vert:Bx,background_frag:Ox,backgroundCube_vert:Gx,backgroundCube_frag:zx,cube_vert:Hx,cube_frag:Vx,depth_vert:Wx,depth_frag:Xx,distanceRGBA_vert:Yx,distanceRGBA_frag:$x,equirect_vert:qx,equirect_frag:Kx,linedashed_vert:Zx,linedashed_frag:jx,meshbasic_vert:Jx,meshbasic_frag:Qx,meshlambert_vert:ev,meshlambert_frag:tv,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:av,meshphong_frag:ov,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:uv,points_vert:dv,points_frag:fv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:yv},Be={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ri={basic:{uniforms:ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ge(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:ln([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:ln([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new ge(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:ln([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:ln([Be.points,Be.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:ln([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:ln([Be.common,Be.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:ln([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:ln([Be.sprite,Be.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:ln([Be.common,Be.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:ln([Be.lights,Be.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ri.physical={uniforms:ln([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Zl={r:0,b:0,g:0},Rs=new Vn,xv=new Et;function vv(i,e,t,n,s,r,a){let l=new ge(0),o=r===!0?0:1,c,h,u=null,d=0,f=null;function p(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function y(_){let b=!1,A=p(_);A===null?m(l,o):A&&A.isColor&&(m(A,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,b){let A=p(b);A&&(A.isCubeTexture||A.mapping===Ta)?(h===void 0&&(h=new Tt(new Gt(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:As(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(b.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(Rs)),h.material.toneMapped=bt.getTransfer(A.colorSpace)!==It,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Tt(new bs(2,2),new fn({name:"BackgroundMaterial",uniforms:As(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=bt.getTransfer(A.colorSpace)!==It,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,b){_.getRGB(Zl,iu(i)),n.buffers.color.setClear(Zl.r,Zl.g,Zl.b,b,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(_,b=1){l.set(_),o=b,m(l,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(l,o)},render:y,addToRenderList:g,dispose:v}}function _v(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(x,T,R,L,U){let N=!1,G=u(L,R,T);r!==G&&(r=G,c(r.object)),N=f(x,L,R,U),N&&p(x,L,R,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,b(x,T,R,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function o(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,T,R){let L=R.wireframe===!0,U=n[x.id];U===void 0&&(U={},n[x.id]=U);let N=U[T.id];N===void 0&&(N={},U[T.id]=N);let G=N[L];return G===void 0&&(G=d(o()),N[L]=G),G}function d(x){let T=[],R=[],L=[];for(let U=0;U<t;U++)T[U]=0,R[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:L,object:x,attributes:{},index:null}}function f(x,T,R,L){let U=r.attributes,N=T.attributes,G=0,W=R.getAttributes();for(let F in W)if(W[F].location>=0){let ae=U[F],ce=N[F];if(ce===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor)),ae===void 0||ae.attribute!==ce||ce&&ae.data!==ce.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function p(x,T,R,L){let U={},N=T.attributes,G=0,W=R.getAttributes();for(let F in W)if(W[F].location>=0){let ae=N[F];ae===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor));let ce={};ce.attribute=ae,ae&&ae.data&&(ce.data=ae.data),U[F]=ce,G++}r.attributes=U,r.attributesNum=G,r.index=L}function y(){let x=r.newAttributes;for(let T=0,R=x.length;T<R;T++)x[T]=0}function g(x){m(x,0)}function m(x,T){let R=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;R[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),U[x]!==T&&(i.vertexAttribDivisor(x,T),U[x]=T)}function v(){let x=r.newAttributes,T=r.enabledAttributes;for(let R=0,L=T.length;R<L;R++)T[R]!==x[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function _(x,T,R,L,U,N,G){G===!0?i.vertexAttribIPointer(x,T,R,U,N):i.vertexAttribPointer(x,T,R,L,U,N)}function b(x,T,R,L){y();let U=L.attributes,N=R.getAttributes(),G=T.defaultAttributeValues;for(let W in N){let F=N[W];if(F.location>=0){let J=U[W];if(J===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(J=x.instanceColor)),J!==void 0){let ae=J.normalized,ce=J.itemSize,ye=e.get(J);if(ye===void 0)continue;let Ne=ye.buffer,be=ye.type,oe=ye.bytesPerElement,$=be===i.INT||be===i.UNSIGNED_INT||J.gpuType===pl;if(J.isInterleavedBufferAttribute){let ie=J.data,xe=ie.stride,De=J.offset;if(ie.isInstancedInterleavedBuffer){for(let B=0;B<F.locationSize;B++)m(F.location+B,ie.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let B=0;B<F.locationSize;B++)g(F.location+B);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let B=0;B<F.locationSize;B++)_(F.location+B,ce/F.locationSize,be,ae,xe*oe,(De+ce/F.locationSize*B)*oe,$)}else{if(J.isInstancedBufferAttribute){for(let ie=0;ie<F.locationSize;ie++)m(F.location+ie,J.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<F.locationSize;ie++)g(F.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let ie=0;ie<F.locationSize;ie++)_(F.location+ie,ce/F.locationSize,be,ae,ce*oe,ce/F.locationSize*ie*oe,$)}}else if(G!==void 0){let ae=G[W];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(F.location,ae);break;case 3:i.vertexAttrib3fv(F.location,ae);break;case 4:i.vertexAttrib4fv(F.location,ae);break;default:i.vertexAttrib1fv(F.location,ae)}}}}v()}function A(){C();for(let x in n){let T=n[x];for(let R in T){let L=T[R];for(let U in L)h(L[U].object),delete L[U];delete T[R]}delete n[x]}}function M(x){if(n[x.id]===void 0)return;let T=n[x.id];for(let R in T){let L=T[R];for(let U in L)h(L[U].object),delete L[U];delete T[R]}delete n[x.id]}function I(x){for(let T in n){let R=n[T];if(R[x.id]===void 0)continue;let L=R[x.id];for(let U in L)h(L[U].object),delete L[U];delete R[x.id]}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function bv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function l(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function o(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let y=0;y<u;y++)p+=h[y]*d[y];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=o}function Mv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==on&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(I){let C=I===vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Xn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==An&&!C)}function o(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:A,maxSamples:M}}function wv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ln,l=new at,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,b=m.clippingState||null;o.value=b,b=h(p,d,_,f);for(let A=0;A!==_;++A)b[A]=t[A];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=o.value,p!==!0||g===null){let m=f+y*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=f;_!==y;++_,b+=4)a.copy(u[_]).applyMatrix4(v,l),a.normal.toArray(g,b),g[b+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Sv(i){let e=new WeakMap;function t(a,l){return l===ul?a.mapping=Ss:l===dl&&(a.mapping=Es),a}function n(a){if(a&&a.isTexture){let l=a.mapping;if(l===ul||l===dl)if(e.has(a)){let o=e.get(a).texture;return t(o,a.mapping)}else{let o=a.image;if(o&&o.height>0){let c=new Fo(o.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let l=a.target;l.removeEventListener("dispose",s);let o=e.get(l);o!==void 0&&(e.delete(l),o.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wr=4,ep=[.125,.215,.35,.446,.526,.582],Is=20,lu=new wa,tp=new ge,cu=null,hu=0,uu=0,du=!1,Ps=(1+Math.sqrt(5))/2,Mr=1/Ps,np=[new O(-Ps,Mr,0),new O(Ps,Mr,0),new O(-Mr,0,Ps),new O(Mr,0,Ps),new O(0,Ps,-Mr),new O(0,Ps,Mr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Ev=new O,Ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Ev}=r;cu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o,l),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cu,hu,uu),this._renderer.xr.enabled=du,e.scissorTest=!1,jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:vr,format:on,colorSpace:xs,depthBuffer:!1},s=ip(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ip(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tv(r)),this._blurMaterial=Av(r,e,t)}return s}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,lu)}_sceneToCubeUV(e,t,n,s,r){let o=new rn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(tp),u.toneMapping=Ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Wn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new Tt(new Gt,y),m=!1,v=e.background;v?v.isColor&&(y.color.copy(v),e.background=null,m=!0):(y.color.copy(tp),m=!0);for(let _=0;_<6;_++){let b=_%3;b===0?(o.up.set(0,c[_],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x+h[_],r.y,r.z)):b===1?(o.up.set(0,0,c[_]),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y+h[_],r.z)):(o.up.set(0,c[_],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y,r.z+h[_]));let A=this._cubeSize;jl(s,b*A,_>2?A:0,A,A),u.setRenderTarget(s),m&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ss||e.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;let o=this._cubeSize;jl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,lu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=np[(s-r-1)%np.length];this._blur(e,r-1,r,a,l)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,l){let o=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Tt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Is-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):Is;g>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Is}`);let m=[],v=0;for(let I=0;I<Is;++I){let C=I/y,w=Math.exp(-C*C/2);m.push(w),I===0?v+=w:I<g&&(v+=2*w)}for(let I=0;I<m.length;I++)m[I]=m[I]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let b=this._sizeLods[s],A=3*b*(s>_-wr?s-_+wr:0),M=4*(this._cubeSize-b);jl(t,A,M,3*b,2*b),o.setRenderTarget(t),o.render(u,lu)}};function Tv(i){let e=[],t=[],n=[],s=i,r=i-wr+1+ep.length;for(let a=0;a<r;a++){let l=Math.pow(2,s);t.push(l);let o=1/l;a>i-wr?o=ep[a-i+wr-1]:a===0&&(o=0),n.push(o);let c=1/(l-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,y=3,g=2,m=1,v=new Float32Array(y*p*f),_=new Float32Array(g*p*f),b=new Float32Array(m*p*f);for(let M=0;M<f;M++){let I=M%3*2/3-1,C=M>2?0:-1,w=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];v.set(w,y*p*M),_.set(d,g*p*M);let x=[M,M,M,M,M,M];b.set(x,m*p*M)}let A=new Rt;A.setAttribute("position",new rt(v,y)),A.setAttribute("uv",new rt(_,g)),A.setAttribute("faceIndex",new rt(b,m)),e.push(A),s>wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ip(i,e,t){let n=new Qn(i,e,t);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Av(i,e,t){let n=new Float32Array(Is),s=new O(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function sp(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function rp(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function Rv(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){let o=l.mapping,c=o===ul||o===dl,h=o===Ss||o===Es;if(c||h){let u=e.get(l),d=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return t===null&&(t=new Ql(i)),u=c?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{let f=l.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Ql(i)),u=c?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let o=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&o++;return o===c}function r(l){let o=l.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Cv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Pv(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function o(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,y=0;if(f!==null){let v=f.array;y=f.version;for(let _=0,b=v.length;_<b;_+=3){let A=v[_+0],M=v[_+1],I=v[_+2];d.push(A,M,M,I,I,A)}}else if(p!==void 0){let v=p.array;y=p.version;for(let _=0,b=v.length/3-1;_<b;_+=3){let A=_+0,M=_+1,I=_+2;d.push(A,M,M,I,I,A)}}else return;let g=new(nu(d)?ia:na)(d,1);g.version=y;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:l,update:o,getWireframeAttribute:h}}function Iv(i,e,t){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,y){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,p);let m=0;for(let v=0;v<p;v++)m+=f[v]*y[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lv(i,e,t){let n=new WeakMap,s=new Ut;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let w=function(){I.dispose(),n.delete(l),l.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),y===!0&&(_=3);let b=l.attributes.position.count*_,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*A*4*u),I=new ta(M,b,A,u);I.type=An,I.needsUpdate=!0;let C=_*4;for(let x=0;x<u;x++){let T=g[x],R=m[x],L=v[x],U=b*A*4*x;for(let N=0;N<T.count;N++){let G=N*C;f===!0&&(s.fromBufferAttribute(T,N),M[U+G+0]=s.x,M[U+G+1]=s.y,M[U+G+2]=s.z,M[U+G+3]=0),p===!0&&(s.fromBufferAttribute(R,N),M[U+G+4]=s.x,M[U+G+5]=s.y,M[U+G+6]=s.z,M[U+G+7]=0),y===!0&&(s.fromBufferAttribute(L,N),M[U+G+8]=s.x,M[U+G+9]=s.y,M[U+G+10]=s.z,M[U+G+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new Me(b,A)},n.set(l,d),l.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function kv(i,e,t,n){let s=new WeakMap;function r(o){let c=n.render.frame,h=o.geometry,u=e.get(o,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),s.get(o)!==c&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,c))),o.isSkinnedMesh){let d=o.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function l(o){let c=o.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Sp=new xn,ap=new ca(1,1),Ep=new ta,Tp=new ko,Ap=new ra,op=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=lp[e];t===void 0&&(t=new Int32Array(e),lp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Ov(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;up.set(n),i.uniformMatrix2fv(this.addr,!1,up),Xt(t,n)}}function Gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;hp.set(n),i.uniformMatrix3fv(this.addr,!1,hp),Xt(t,n)}}function zv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),Xt(t,n)}}function Hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ap.compareFunction=Qh,r=ap):r=Sp,t.setTexture2D(e||r,s)}function jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tp,s)}function Jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ap,s)}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ep,s)}function e_(i){switch(i){case 5126:return Nv;case 35664:return Fv;case 35665:return Uv;case 35666:return Bv;case 35674:return Ov;case 35675:return Gv;case 35676:return zv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return Yv;case 36294:return $v;case 36295:return qv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function t_(i,e){i.uniform1fv(this.addr,e)}function n_(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function i_(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function s_(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function r_(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function a_(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function o_(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function l_(i,e){i.uniform1iv(this.addr,e)}function c_(i,e){i.uniform2iv(this.addr,e)}function h_(i,e){i.uniform3iv(this.addr,e)}function u_(i,e){i.uniform4iv(this.addr,e)}function d_(i,e){i.uniform1uiv(this.addr,e)}function f_(i,e){i.uniform2uiv(this.addr,e)}function p_(i,e){i.uniform3uiv(this.addr,e)}function m_(i,e){i.uniform4uiv(this.addr,e)}function g_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Sp,r[a])}function y_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Tp,r[a])}function x_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ap,r[a])}function v_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ep,r[a])}function __(i){switch(i){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}var pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e_(t.type)}},mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=__(t.type)}},gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function dp(i,e){i.seq.push(e),i.map[e.id]=e}function b_(i,e,t){let n=i.name,s=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),a=fu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){dp(t,c===void 0?new pu(l,i,e):new mu(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new gu(l),dp(t,u)),t=u}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);b_(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function fp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var M_=37297,w_=0;function S_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var pp=new at;function E_(i){bt._getMatrix(pp,bt.workingColorSpace,i);let e=`mat3( ${pp.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case Jr:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+S_(i.getShaderSource(e),l)}else return r}function T_(i,e){let t=E_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function A_(i,e){let t;switch(e){case Cf:t="Linear";break;case Pf:t="Reinhard";break;case If:t="Cineon";break;case hl:t="ACESFilmic";break;case Lf:t="AgX";break;case kf:t="Neutral";break;case Df:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new O;function R_(){bt.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function P_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function I_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Da(i){return i!==""}function gp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(D_,k_)}var L_=new Map;function k_(i,e){let t=ut[e];if(t===void 0){let n=L_.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(i){return i.replace(N_,F_)}function F_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function U_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function B_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case Es:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Es:e="ENVMAP_MODE_REFRACTION";break}return e}function G_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vh:e="ENVMAP_BLENDING_MULTIPLY";break;case Af:e="ENVMAP_BLENDING_MIX";break;case Rf:e="ENVMAP_BLENDING_ADD";break}return e}function z_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function H_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=U_(t),c=B_(t),h=O_(t),u=G_(t),d=z_(t),f=C_(t),p=P_(r),y=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Da).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(g=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ai?A_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,T_("linearToOutputTexel",t.outputColorSpace),R_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),a=yu(a),a=gp(a,t),a=yp(a,t),l=yu(l),l=gp(l,t),l=yp(l,t),a=xp(a),l=xp(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+a,b=v+m+l,A=fp(s,s.VERTEX_SHADER,_),M=fp(s,s.FRAGMENT_SHADER,b);s.attachShader(y,A),s.attachShader(y,M),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(y)||"",L=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(M)||"",N=R.trim(),G=L.trim(),W=U.trim(),F=!0,J=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,M);else{let ae=mp(s,A,"vertex"),ce=mp(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+ae+`
`+ce)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(G===""||W==="")&&(J=!1);J&&(T.diagnostics={runnable:F,programLog:N,vertexShader:{log:G,prefix:g},fragmentShader:{log:W,prefix:m}})}s.deleteShader(A),s.deleteShader(M),C=new Sr(s,y),w=I_(s,y)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,M_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=M,this}var V_=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=V_++,this.code=e,this.usedTimes=0}};function W_(i,e,t,n,s,r,a){let l=new hr,o=new xu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,x,T,R,L){let U=R.fog,N=L.geometry,G=w.isMeshStandardMaterial?R.environment:null,W=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),F=W&&W.mapping===Ta?W.image.height:null,J=p[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ae=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ce=ae!==void 0?ae.length:0,ye=0;N.morphAttributes.position!==void 0&&(ye=1),N.morphAttributes.normal!==void 0&&(ye=2),N.morphAttributes.color!==void 0&&(ye=3);let Ne,be,oe,$;if(J){let yt=ri[J];Ne=yt.vertexShader,be=yt.fragmentShader}else Ne=w.vertexShader,be=w.fragmentShader,o.update(w),oe=o.getVertexShaderID(w),$=o.getFragmentShaderID(w);let ie=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,B=L.isBatchedMesh===!0,pe=!!w.map,Te=!!w.matcap,k=!!W,ee=!!w.aoMap,te=!!w.lightMap,Z=!!w.bumpMap,Q=!!w.normalMap,le=!!w.displacementMap,de=!!w.emissiveMap,_e=!!w.metalnessMap,ke=!!w.roughnessMap,We=w.anisotropy>0,E=w.clearcoat>0,S=w.dispersion>0,H=w.iridescence>0,P=w.sheen>0,X=w.transmission>0,q=We&&!!w.anisotropyMap,ue=E&&!!w.clearcoatMap,he=E&&!!w.clearcoatNormalMap,we=E&&!!w.clearcoatRoughnessMap,Pe=H&&!!w.iridescenceMap,fe=H&&!!w.iridescenceThicknessMap,Se=P&&!!w.sheenColorMap,Oe=P&&!!w.sheenRoughnessMap,Ge=!!w.specularMap,Le=!!w.specularColorMap,Ye=!!w.specularIntensityMap,V=X&&!!w.transmissionMap,ve=X&&!!w.thicknessMap,Ae=!!w.gradientMap,Fe=!!w.alphaMap,Ee=w.alphaTest>0,me=!!w.alphaHash,Xe=!!w.extensions,Qe=Ai;w.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let Ct={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:Ne,fragmentShader:be,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:B,batchingColor:B&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:xs,alphaToCoverage:!!w.alphaToCoverage,map:pe,matcap:Te,envMap:k,envMapMode:k&&W.mapping,envMapCubeUVHeight:F,aoMap:ee,lightMap:te,bumpMap:Z,normalMap:Q,displacementMap:d&&le,emissiveMap:de,normalMapObjectSpace:Q&&w.normalMapType===Uf,normalMapTangentSpace:Q&&w.normalMapType===Jh,metalnessMap:_e,roughnessMap:ke,anisotropy:We,anisotropyMap:q,clearcoat:E,clearcoatMap:ue,clearcoatNormalMap:he,clearcoatRoughnessMap:we,dispersion:S,iridescence:H,iridescenceMap:Pe,iridescenceThicknessMap:fe,sheen:P,sheenColorMap:Se,sheenRoughnessMap:Oe,specularMap:Ge,specularColorMap:Le,specularIntensityMap:Ye,transmission:X,transmissionMap:V,thicknessMap:ve,gradientMap:Ae,opaque:w.transparent===!1&&w.blending===gs&&w.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ee,alphaHash:me,combine:w.combine,mapUv:pe&&y(w.map.channel),aoMapUv:ee&&y(w.aoMap.channel),lightMapUv:te&&y(w.lightMap.channel),bumpMapUv:Z&&y(w.bumpMap.channel),normalMapUv:Q&&y(w.normalMap.channel),displacementMapUv:le&&y(w.displacementMap.channel),emissiveMapUv:de&&y(w.emissiveMap.channel),metalnessMapUv:_e&&y(w.metalnessMap.channel),roughnessMapUv:ke&&y(w.roughnessMap.channel),anisotropyMapUv:q&&y(w.anisotropyMap.channel),clearcoatMapUv:ue&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&y(w.sheenRoughnessMap.channel),specularMapUv:Ge&&y(w.specularMap.channel),specularColorMapUv:Le&&y(w.specularColorMap.channel),specularIntensityMapUv:Ye&&y(w.specularIntensityMap.channel),transmissionMapUv:V&&y(w.transmissionMap.channel),thicknessMapUv:ve&&y(w.thicknessMap.channel),alphaMapUv:Fe&&y(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Q||We),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(pe||Fe),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ye,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:pe&&w.map.isVideoTexture===!0&&bt.getTransfer(w.map.colorSpace)===It,decodeVideoTextureEmissive:de&&w.emissiveMap.isVideoTexture===!0&&bt.getTransfer(w.emissiveMap.colorSpace)===It,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===si,flipSided:w.side===pn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&w.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function m(w){let x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)x.push(T),x.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(v(x,w),_(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function v(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function _(w,x){l.disableAll(),x.supportsVertexTextures&&l.enable(0),x.instancing&&l.enable(1),x.instancingColor&&l.enable(2),x.instancingMorph&&l.enable(3),x.matcap&&l.enable(4),x.envMap&&l.enable(5),x.normalMapObjectSpace&&l.enable(6),x.normalMapTangentSpace&&l.enable(7),x.clearcoat&&l.enable(8),x.iridescence&&l.enable(9),x.alphaTest&&l.enable(10),x.vertexColors&&l.enable(11),x.vertexAlphas&&l.enable(12),x.vertexUv1s&&l.enable(13),x.vertexUv2s&&l.enable(14),x.vertexUv3s&&l.enable(15),x.vertexTangents&&l.enable(16),x.anisotropy&&l.enable(17),x.alphaHash&&l.enable(18),x.batching&&l.enable(19),x.dispersion&&l.enable(20),x.batchingColor&&l.enable(21),x.gradientMap&&l.enable(22),w.push(l.mask),l.disableAll(),x.fog&&l.enable(0),x.useFog&&l.enable(1),x.flatShading&&l.enable(2),x.logarithmicDepthBuffer&&l.enable(3),x.reversedDepthBuffer&&l.enable(4),x.skinning&&l.enable(5),x.morphTargets&&l.enable(6),x.morphNormals&&l.enable(7),x.morphColors&&l.enable(8),x.premultipliedAlpha&&l.enable(9),x.shadowMapEnabled&&l.enable(10),x.doubleSided&&l.enable(11),x.flipSided&&l.enable(12),x.useDepthPacking&&l.enable(13),x.dithering&&l.enable(14),x.transmission&&l.enable(15),x.sheen&&l.enable(16),x.opaque&&l.enable(17),x.pointsUvs&&l.enable(18),x.decodeVideoTexture&&l.enable(19),x.decodeVideoTextureEmissive&&l.enable(20),x.alphaToCoverage&&l.enable(21),w.push(l.mask)}function b(w){let x=p[w.type],T;if(x){let R=ri[x];T=qf.clone(R.uniforms)}else T=w.uniforms;return T}function A(w,x){let T;for(let R=0,L=h.length;R<L;R++){let U=h[R];if(U.cacheKey===x){T=U,++T.usedTimes;break}}return T===void 0&&(T=new H_(i,x,w,r),h.push(T)),T}function M(w){if(--w.usedTimes===0){let x=h.indexOf(w);h[x]=h[h.length-1],h.pop(),w.destroy()}}function I(w){o.remove(w)}function C(){o.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:A,releaseProgram:M,releaseShaderCache:I,programs:h,dispose:C}}function X_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Y_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _p(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,p,y,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:y,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=y,m.group=g),e++,m}function l(u,d,f,p,y,g){let m=a(u,d,f,p,y,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function o(u,d,f,p,y,g){let m=a(u,d,f,p,y,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Y_),n.length>1&&n.sort(d||_p),s.length>1&&s.sort(d||_p)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:o,finish:h,sort:c}}function $_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new bp,i.set(n,[a])):s>=r.length?(a=new bp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ge};break;case"SpotLight":t={position:new O,direction:new O,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function K_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z_=0;function j_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J_(i){let e=new q_,t=K_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Et,a=new Et;function l(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,y=0,g=0,m=0,v=0,_=0,b=0,A=0,M=0,I=0;c.sort(j_);for(let w=0,x=c.length;w<x;w++){let T=c[w],R=T.color,L=T.intensity,U=T.distance,N=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=R.r*L,u+=R.g*L,d+=R.b*L;else if(T.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(T.sh.coefficients[G],L);I++}else if(T.isDirectionalLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let W=T.shadow,F=t.get(T);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=T.shadow.matrix,v++}n.directional[f]=G,f++}else if(T.isSpotLight){let G=e.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(R).multiplyScalar(L),G.distance=U,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,n.spot[y]=G;let W=T.shadow;if(T.map&&(n.spotLightMap[A]=T.map,A++,W.updateMatrices(T),T.castShadow&&M++),n.spotLightMatrix[y]=W.matrix,T.castShadow){let F=t.get(T);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=N,b++}y++}else if(T.isRectAreaLight){let G=e.get(T);G.color.copy(R).multiplyScalar(L),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=G,g++}else if(T.isPointLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){let W=T.shadow,F=t.get(T);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,F.shadowCameraNear=W.camera.near,F.shadowCameraFar=W.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=T.shadow.matrix,_++}n.point[p]=G,p++}else if(T.isHemisphereLight){let G=e.get(T);G.skyColor.copy(T.color).multiplyScalar(L),G.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[m]=G,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==b||C.numSpotMaps!==A||C.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=b+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=I,C.directionalLength=f,C.pointLength=p,C.spotLength=y,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=b,C.numSpotMaps=A,C.numLightProbes=I,n.version=Z_++)}function o(c,h){let u=0,d=0,f=0,p=0,y=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(_.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let b=n.rectArea[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),y++}}}return{setup:l,setupView:o,state:n}}function Mp(i){let e=new J_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function l(){e.setup(t)}function o(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:o,pushLight:r,pushShadow:a}}function Q_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Mp(i),e.set(s,[l])):r>=a.length?(l=new Mp(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tb=`uniform sampler2D shadow_pass;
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
}`;function nb(i,e,t){let n=new dr,s=new Me,r=new Me,a=new Ut,l=new ni({depthPacking:Ki}),o=new Wo,c={},h=t.maxTextureSize,u={[_i]:pn,[pn]:_i,[si]:si},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:eb,fragmentShader:tb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Tt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let m=this.type;this.render=function(M,I,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let w=i.getRenderTarget(),x=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ti),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=m!==ii&&this.type===ii,U=m===ii&&this.type!==ii;for(let N=0,G=M.length;N<G;N++){let W=M[N],F=W.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let J=F.getFrameExtents();if(s.multiply(J),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,F.mapSize.y=r.y)),F.map===null||L===!0||U===!0){let ce=this.type!==ii?{minFilter:an,magFilter:an}:{};F.map!==null&&F.map.dispose(),F.map=new Qn(s.x,s.y,ce),F.map.texture.name=W.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let ae=F.getViewportCount();for(let ce=0;ce<ae;ce++){let ye=F.getViewport(ce);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),R.viewport(a),F.updateMatrices(W,ce),n=F.getFrustum(),b(I,C,F.camera,W,this.type)}F.isPointLightShadow!==!0&&this.type===ii&&v(F,C),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,x,T)};function v(M,I){let C=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Qn(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(I,null,C,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(I,null,C,f,y,null)}function _(M,I,C,w){let x=null,T=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)x=T;else if(x=C.isPointLight===!0?o:l,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let R=x.uuid,L=I.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let N=U[L];N===void 0&&(N=x.clone(),U[L]=N,I.addEventListener("dispose",A)),x=N}if(x.visible=I.visible,x.wireframe=I.wireframe,w===ii?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:u[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let R=i.properties.get(x);R.light=C}return x}function b(M,I,C,w,x){if(M.visible===!1)return;if(M.layers.test(I.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===ii)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let L=e.update(M),U=M.material;if(Array.isArray(U)){let N=L.groups;for(let G=0,W=N.length;G<W;G++){let F=N[G],J=U[F.materialIndex];if(J&&J.visible){let ae=_(M,J,w,x);M.onBeforeShadow(i,M,I,C,L,ae,F),i.renderBufferDirect(C,null,L,ae,M,F),M.onAfterShadow(i,M,I,C,L,ae,F)}}}else if(U.visible){let N=_(M,U,w,x);M.onBeforeShadow(i,M,I,C,L,N,null),i.renderBufferDirect(C,null,L,N,M,null),M.onAfterShadow(i,M,I,C,L,N,null)}}let R=M.children;for(let L=0,U=R.length;L<U;L++)b(R[L],I,C,w,x)}function A(M){M.target.removeEventListener("dispose",A);for(let C in c){let w=c[C],x=M.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}var ib={[il]:sl,[rl]:ll,[al]:cl,[ys]:ol,[sl]:il,[ll]:rl,[cl]:al,[ol]:ys};function sb(i,e){function t(){let V=!1,ve=new Ut,Ae=null,Fe=new Ut(0,0,0,0);return{setMask:function(Ee){Ae!==Ee&&!V&&(i.colorMask(Ee,Ee,Ee,Ee),Ae=Ee)},setLocked:function(Ee){V=Ee},setClear:function(Ee,me,Xe,Qe,Ct){Ct===!0&&(Ee*=Qe,me*=Qe,Xe*=Qe),ve.set(Ee,me,Xe,Qe),Fe.equals(ve)===!1&&(i.clearColor(Ee,me,Xe,Qe),Fe.copy(ve))},reset:function(){V=!1,Ae=null,Fe.set(-1,0,0,0)}}}function n(){let V=!1,ve=!1,Ae=null,Fe=null,Ee=null;return{setReversed:function(me){if(ve!==me){let Xe=e.get("EXT_clip_control");me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),ve=me;let Qe=Ee;Ee=null,this.setClear(Qe)}},getReversed:function(){return ve},setTest:function(me){me?ie(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(me){Ae!==me&&!V&&(i.depthMask(me),Ae=me)},setFunc:function(me){if(ve&&(me=ib[me]),Fe!==me){switch(me){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=me}},setLocked:function(me){V=me},setClear:function(me){Ee!==me&&(ve&&(me=1-me),i.clearDepth(me),Ee=me)},reset:function(){V=!1,Ae=null,Fe=null,Ee=null,ve=!1}}}function s(){let V=!1,ve=null,Ae=null,Fe=null,Ee=null,me=null,Xe=null,Qe=null,Ct=null;return{setTest:function(yt){V||(yt?ie(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(yt){ve!==yt&&!V&&(i.stencilMask(yt),ve=yt)},setFunc:function(yt,Pn,hn){(Ae!==yt||Fe!==Pn||Ee!==hn)&&(i.stencilFunc(yt,Pn,hn),Ae=yt,Fe=Pn,Ee=hn)},setOp:function(yt,Pn,hn){(me!==yt||Xe!==Pn||Qe!==hn)&&(i.stencilOp(yt,Pn,hn),me=yt,Xe=Pn,Qe=hn)},setLocked:function(yt){V=yt},setClear:function(yt){Ct!==yt&&(i.clearStencil(yt),Ct=yt)},reset:function(){V=!1,ve=null,Ae=null,Fe=null,Ee=null,me=null,Xe=null,Qe=null,Ct=null}}}let r=new t,a=new n,l=new s,o=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,y=!1,g=null,m=null,v=null,_=null,b=null,A=null,M=null,I=new ge(0,0,0),C=0,w=!1,x=null,T=null,R=null,L=null,U=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=W>=2);let J=null,ae={},ce=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Ne=new Ut().fromArray(ce),be=new Ut().fromArray(ye);function oe(V,ve,Ae,Fe){let Ee=new Uint8Array(4),me=i.createTexture();i.bindTexture(V,me),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Ae;Xe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ve+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return me}let $={};$[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ys),Z(!1),Q(Oh),ie(i.CULL_FACE),ee(Ti);function ie(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function xe(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function De(V,ve){return u[V]!==ve?(i.bindFramebuffer(V,ve),u[V]=ve,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function B(V,ve){let Ae=f,Fe=!1;if(V){Ae=d.get(ve),Ae===void 0&&(Ae=[],d.set(ve,Ae));let Ee=V.textures;if(Ae.length!==Ee.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Xe=Ee.length;me<Xe;me++)Ae[me]=i.COLOR_ATTACHMENT0+me;Ae.length=Ee.length,Fe=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ae)}function pe(V){return p!==V?(i.useProgram(V),p=V,!0):!1}let Te={[Gi]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};Te[df]=i.MIN,Te[ff]=i.MAX;let k={[pf]:i.ZERO,[mf]:i.ONE,[gf]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[xf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[Ro]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[Sf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(V,ve,Ae,Fe,Ee,me,Xe,Qe,Ct,yt){if(V===Ti){y===!0&&(xe(i.BLEND),y=!1);return}if(y===!1&&(ie(i.BLEND),y=!0),V!==cf){if(V!==g||yt!==w){if((m!==Gi||b!==Gi)&&(i.blendEquation(i.FUNC_ADD),m=Gi,b=Gi),yt)switch(V){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,_=null,A=null,M=null,I.set(0,0,0),C=0,g=V,w=yt}return}Ee=Ee||ve,me=me||Ae,Xe=Xe||Fe,(ve!==m||Ee!==b)&&(i.blendEquationSeparate(Te[ve],Te[Ee]),m=ve,b=Ee),(Ae!==v||Fe!==_||me!==A||Xe!==M)&&(i.blendFuncSeparate(k[Ae],k[Fe],k[me],k[Xe]),v=Ae,_=Fe,A=me,M=Xe),(Qe.equals(I)===!1||Ct!==C)&&(i.blendColor(Qe.r,Qe.g,Qe.b,Ct),I.copy(Qe),C=Ct),g=V,w=!1}function te(V,ve){V.side===si?xe(i.CULL_FACE):ie(i.CULL_FACE);let Ae=V.side===pn;ve&&(Ae=!Ae),Z(Ae),V.blending===gs&&V.transparent===!1?ee(Ti):ee(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Fe=V.stencilWrite;l.setTest(Fe),Fe&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),de(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(V){x!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),x=V)}function Q(V){V!==of?(ie(i.CULL_FACE),V!==T&&(V===Oh?i.cullFace(i.BACK):V===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),T=V}function le(V){V!==R&&(G&&i.lineWidth(V),R=V)}function de(V,ve,Ae){V?(ie(i.POLYGON_OFFSET_FILL),(L!==ve||U!==Ae)&&(i.polygonOffset(ve,Ae),L=ve,U=Ae)):xe(i.POLYGON_OFFSET_FILL)}function _e(V){V?ie(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function ke(V){V===void 0&&(V=i.TEXTURE0+N-1),J!==V&&(i.activeTexture(V),J=V)}function We(V,ve,Ae){Ae===void 0&&(J===null?Ae=i.TEXTURE0+N-1:Ae=J);let Fe=ae[Ae];Fe===void 0&&(Fe={type:void 0,texture:void 0},ae[Ae]=Fe),(Fe.type!==V||Fe.texture!==ve)&&(J!==Ae&&(i.activeTexture(Ae),J=Ae),i.bindTexture(V,ve||$[V]),Fe.type=V,Fe.texture=ve)}function E(){let V=ae[J];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function P(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(V){Ne.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ne.copy(V))}function Oe(V){be.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),be.copy(V))}function Ge(V,ve){let Ae=c.get(ve);Ae===void 0&&(Ae=new WeakMap,c.set(ve,Ae));let Fe=Ae.get(V);Fe===void 0&&(Fe=i.getUniformBlockIndex(ve,V.name),Ae.set(V,Fe))}function Le(V,ve){let Fe=c.get(ve).get(V);o.get(ve)!==Fe&&(i.uniformBlockBinding(ve,Fe,V.__bindingPointIndex),o.set(ve,Fe))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,ae={},u={},d=new WeakMap,f=[],p=null,y=!1,g=null,m=null,v=null,_=null,b=null,A=null,M=null,I=new ge(0,0,0),C=0,w=!1,x=null,T=null,R=null,L=null,U=null,Ne.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ie,disable:xe,bindFramebuffer:De,drawBuffers:B,useProgram:pe,setBlending:ee,setMaterial:te,setFlipSided:Z,setCullFace:Q,setLineWidth:le,setPolygonOffset:de,setScissorTest:_e,activeTexture:ke,bindTexture:We,unbindTexture:E,compressedTexImage2D:S,compressedTexImage3D:H,texImage2D:Pe,texImage3D:fe,updateUBOMapping:Ge,uniformBlockBinding:Le,texStorage2D:he,texStorage3D:we,texSubImage2D:P,texSubImage3D:X,compressedTexSubImage2D:q,compressedTexSubImage3D:ue,scissor:Se,viewport:Oe,reset:Ye}}function rb(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,S){return f?new OffscreenCanvas(E,S):ea("canvas")}function y(E,S,H){let P=1,X=We(E);if((X.width>H||X.height>H)&&(P=H/Math.max(X.width,X.height)),P<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(P*X.width),ue=Math.floor(P*X.height);u===void 0&&(u=p(q,ue));let he=S?p(q,ue):u;return he.width=q,he.height=ue,he.getContext("2d").drawImage(E,0,0,q,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+q+"x"+ue+")."),he}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),E;return E}function g(E){return E.generateMipmaps}function m(E){i.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(E,S,H,P,X=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=S;if(S===i.RED&&(H===i.FLOAT&&(q=i.R32F),H===i.HALF_FLOAT&&(q=i.R16F),H===i.UNSIGNED_BYTE&&(q=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.R8UI),H===i.UNSIGNED_SHORT&&(q=i.R16UI),H===i.UNSIGNED_INT&&(q=i.R32UI),H===i.BYTE&&(q=i.R8I),H===i.SHORT&&(q=i.R16I),H===i.INT&&(q=i.R32I)),S===i.RG&&(H===i.FLOAT&&(q=i.RG32F),H===i.HALF_FLOAT&&(q=i.RG16F),H===i.UNSIGNED_BYTE&&(q=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RG8UI),H===i.UNSIGNED_SHORT&&(q=i.RG16UI),H===i.UNSIGNED_INT&&(q=i.RG32UI),H===i.BYTE&&(q=i.RG8I),H===i.SHORT&&(q=i.RG16I),H===i.INT&&(q=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(q=i.RGB16UI),H===i.UNSIGNED_INT&&(q=i.RGB32UI),H===i.BYTE&&(q=i.RGB8I),H===i.SHORT&&(q=i.RGB16I),H===i.INT&&(q=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),H===i.UNSIGNED_INT&&(q=i.RGBA32UI),H===i.BYTE&&(q=i.RGBA8I),H===i.SHORT&&(q=i.RGBA16I),H===i.INT&&(q=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),S===i.RGBA){let ue=X?Jr:bt.getTransfer(P);H===i.FLOAT&&(q=i.RGBA32F),H===i.HALF_FLOAT&&(q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(q=ue===It?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(E,S){let H;return E?S===null||S===qi||S===_r?H=i.DEPTH24_STENCIL8:S===An?H=i.DEPTH32F_STENCIL8:S===xr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qi||S===_r?H=i.DEPTH_COMPONENT24:S===An?H=i.DEPTH_COMPONENT32F:S===xr&&(H=i.DEPTH_COMPONENT16),H}function A(E,S){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==an&&E.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function M(E){let S=E.target;S.removeEventListener("dispose",M),C(S),S.isVideoTexture&&h.delete(S)}function I(E){let S=E.target;S.removeEventListener("dispose",I),x(S)}function C(E){let S=n.get(E);if(S.__webglInit===void 0)return;let H=E.source,P=d.get(H);if(P){let X=P[S.__cacheKey];X.usedTimes--,X.usedTimes===0&&w(E),Object.keys(P).length===0&&d.delete(H)}n.remove(E)}function w(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let H=E.source,P=d.get(H);delete P[S.__cacheKey],a.memory.textures--}function x(E){let S=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(S.__webglFramebuffer[P]))for(let X=0;X<S.__webglFramebuffer[P].length;X++)i.deleteFramebuffer(S.__webglFramebuffer[P][X]);else i.deleteFramebuffer(S.__webglFramebuffer[P]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[P])}else{if(Array.isArray(S.__webglFramebuffer))for(let P=0;P<S.__webglFramebuffer.length;P++)i.deleteFramebuffer(S.__webglFramebuffer[P]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let P=0;P<S.__webglColorRenderbuffer.length;P++)S.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[P]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=E.textures;for(let P=0,X=H.length;P<X;P++){let q=n.get(H[P]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(H[P])}n.remove(E)}let T=0;function R(){T=0}function L(){let E=T;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),T+=1,E}function U(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function N(E,S){let H=n.get(E);if(E.isVideoTexture&&_e(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let P=E.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,E,S);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function G(E,S){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){$(H,E,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function W(E,S){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){$(H,E,S);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function F(E,S){let H=n.get(E);if(E.version>0&&H.__version!==E.version){ie(H,E,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let J={[Co]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},ae={[an]:i.NEAREST,[Nf]:i.NEAREST_MIPMAP_NEAREST,[Aa]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[fl]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},ce={[Bf]:i.NEVER,[Wf]:i.ALWAYS,[Of]:i.LESS,[Qh]:i.LEQUAL,[Gf]:i.EQUAL,[Vf]:i.GEQUAL,[zf]:i.GREATER,[Hf]:i.NOTEQUAL};function ye(E,S){if(S.type===An&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===yn||S.magFilter===fl||S.magFilter===Aa||S.magFilter===$i||S.minFilter===yn||S.minFilter===fl||S.minFilter===Aa||S.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,J[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,J[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,J[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ae[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ae[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===an||S.minFilter!==Aa&&S.minFilter!==$i||S.type===An&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ne(E,S){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",M));let P=S.source,X=d.get(P);X===void 0&&(X={},d.set(P,X));let q=U(S);if(q!==E.__cacheKey){X[q]===void 0&&(X[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),X[q].usedTimes++;let ue=X[E.__cacheKey];ue!==void 0&&(X[E.__cacheKey].usedTimes--,ue.usedTimes===0&&w(S)),E.__cacheKey=q,E.__webglTexture=X[q].texture}return H}function be(E,S,H){return Math.floor(Math.floor(E/H)/S)}function oe(E,S,H,P){let q=E.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,P,S.data);else{q.sort((fe,Se)=>fe.start-Se.start);let ue=0;for(let fe=1;fe<q.length;fe++){let Se=q[ue],Oe=q[fe],Ge=Se.start+Se.count,Le=be(Oe.start,S.width,4),Ye=be(Se.start,S.width,4);Oe.start<=Ge+1&&Le===Ye&&be(Oe.start+Oe.count-1,S.width,4)===Le?Se.count=Math.max(Se.count,Oe.start+Oe.count-Se.start):(++ue,q[ue]=Oe)}q.length=ue+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let fe=0,Se=q.length;fe<Se;fe++){let Oe=q[fe],Ge=Math.floor(Oe.start/4),Le=Math.ceil(Oe.count/4),Ye=Ge%S.width,V=Math.floor(Ge/S.width),ve=Le,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Ye,V,ve,Ae,H,P,S.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function $(E,S,H){let P=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(P=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(P=i.TEXTURE_3D);let X=Ne(E,S),q=S.source;t.bindTexture(P,E.__webglTexture,i.TEXTURE0+H);let ue=n.get(q);if(q.version!==ue.__version||X===!0){t.activeTexture(i.TEXTURE0+H);let he=bt.getPrimaries(bt.workingColorSpace),we=S.colorSpace===Ri?null:bt.getPrimaries(S.colorSpace),Pe=S.colorSpace===Ri||he===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let fe=y(S.image,!1,s.maxTextureSize);fe=ke(S,fe);let Se=r.convert(S.format,S.colorSpace),Oe=r.convert(S.type),Ge=_(S.internalFormat,Se,Oe,S.colorSpace,S.isVideoTexture);ye(P,S);let Le,Ye=S.mipmaps,V=S.isVideoTexture!==!0,ve=ue.__version===void 0||X===!0,Ae=q.dataReady,Fe=A(S,fe);if(S.isDepthTexture)Ge=b(S.format===br,S.type),ve&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ge,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ge,fe.width,fe.height,0,Se,Oe,null));else if(S.isDataTexture)if(Ye.length>0){V&&ve&&t.texStorage2D(i.TEXTURE_2D,Fe,Ge,Ye[0].width,Ye[0].height);for(let Ee=0,me=Ye.length;Ee<me;Ee++)Le=Ye[Ee],V?Ae&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Le.width,Le.height,Se,Oe,Le.data):t.texImage2D(i.TEXTURE_2D,Ee,Ge,Le.width,Le.height,0,Se,Oe,Le.data);S.generateMipmaps=!1}else V?(ve&&t.texStorage2D(i.TEXTURE_2D,Fe,Ge,fe.width,fe.height),Ae&&oe(S,fe,Se,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ge,fe.width,fe.height,0,Se,Oe,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){V&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ge,Ye[0].width,Ye[0].height,fe.depth);for(let Ee=0,me=Ye.length;Ee<me;Ee++)if(Le=Ye[Ee],S.format!==on)if(Se!==null)if(V){if(Ae)if(S.layerUpdates.size>0){let Xe=ou(Le.width,Le.height,S.format,S.type);for(let Qe of S.layerUpdates){let Ct=Le.data.subarray(Qe*Xe/Le.data.BYTES_PER_ELEMENT,(Qe+1)*Xe/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Qe,Le.width,Le.height,1,Se,Ct)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Le.width,Le.height,fe.depth,Se,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,Ge,Le.width,Le.height,fe.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Le.width,Le.height,fe.depth,Se,Oe,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,Ge,Le.width,Le.height,fe.depth,0,Se,Oe,Le.data)}else{V&&ve&&t.texStorage2D(i.TEXTURE_2D,Fe,Ge,Ye[0].width,Ye[0].height);for(let Ee=0,me=Ye.length;Ee<me;Ee++)Le=Ye[Ee],S.format!==on?Se!==null?V?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,Le.width,Le.height,Se,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,Ge,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ae&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Le.width,Le.height,Se,Oe,Le.data):t.texImage2D(i.TEXTURE_2D,Ee,Ge,Le.width,Le.height,0,Se,Oe,Le.data)}else if(S.isDataArrayTexture)if(V){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ge,fe.width,fe.height,fe.depth),Ae)if(S.layerUpdates.size>0){let Ee=ou(fe.width,fe.height,S.format,S.type);for(let me of S.layerUpdates){let Xe=fe.data.subarray(me*Ee/fe.data.BYTES_PER_ELEMENT,(me+1)*Ee/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,fe.width,fe.height,1,Se,Oe,Xe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Se,Oe,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,fe.width,fe.height,fe.depth,0,Se,Oe,fe.data);else if(S.isData3DTexture)V?(ve&&t.texStorage3D(i.TEXTURE_3D,Fe,Ge,fe.width,fe.height,fe.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Se,Oe,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,fe.width,fe.height,fe.depth,0,Se,Oe,fe.data);else if(S.isFramebufferTexture){if(ve)if(V)t.texStorage2D(i.TEXTURE_2D,Fe,Ge,fe.width,fe.height);else{let Ee=fe.width,me=fe.height;for(let Xe=0;Xe<Fe;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,Ge,Ee,me,0,Se,Oe,null),Ee>>=1,me>>=1}}else if(Ye.length>0){if(V&&ve){let Ee=We(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Ge,Ee.width,Ee.height)}for(let Ee=0,me=Ye.length;Ee<me;Ee++)Le=Ye[Ee],V?Ae&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Se,Oe,Le):t.texImage2D(i.TEXTURE_2D,Ee,Ge,Se,Oe,Le);S.generateMipmaps=!1}else if(V){if(ve){let Ee=We(fe);t.texStorage2D(i.TEXTURE_2D,Fe,Ge,Ee.width,Ee.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Oe,fe)}else t.texImage2D(i.TEXTURE_2D,0,Ge,Se,Oe,fe);g(S)&&m(P),ue.__version=q.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ie(E,S,H){if(S.image.length!==6)return;let P=Ne(E,S),X=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);let q=n.get(X);if(X.version!==q.__version||P===!0){t.activeTexture(i.TEXTURE0+H);let ue=bt.getPrimaries(bt.workingColorSpace),he=S.colorSpace===Ri?null:bt.getPrimaries(S.colorSpace),we=S.colorSpace===Ri||ue===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Pe=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,Se=[];for(let me=0;me<6;me++)!Pe&&!fe?Se[me]=y(S.image[me],!0,s.maxCubemapSize):Se[me]=fe?S.image[me].image:S.image[me],Se[me]=ke(S,Se[me]);let Oe=Se[0],Ge=r.convert(S.format,S.colorSpace),Le=r.convert(S.type),Ye=_(S.internalFormat,Ge,Le,S.colorSpace),V=S.isVideoTexture!==!0,ve=q.__version===void 0||P===!0,Ae=X.dataReady,Fe=A(S,Oe);ye(i.TEXTURE_CUBE_MAP,S);let Ee;if(Pe){V&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ye,Oe.width,Oe.height);for(let me=0;me<6;me++){Ee=Se[me].mipmaps;for(let Xe=0;Xe<Ee.length;Xe++){let Qe=Ee[Xe];S.format!==on?Ge!==null?V?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,Qe.width,Qe.height,Ge,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,Ye,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,Qe.width,Qe.height,Ge,Le,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,Ye,Qe.width,Qe.height,0,Ge,Le,Qe.data)}}}else{if(Ee=S.mipmaps,V&&ve){Ee.length>0&&Fe++;let me=We(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ye,me.width,me.height)}for(let me=0;me<6;me++)if(fe){V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Se[me].width,Se[me].height,Ge,Le,Se[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ye,Se[me].width,Se[me].height,0,Ge,Le,Se[me].data);for(let Xe=0;Xe<Ee.length;Xe++){let Ct=Ee[Xe].image[me].image;V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,Ct.width,Ct.height,Ge,Le,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,Ye,Ct.width,Ct.height,0,Ge,Le,Ct.data)}}else{V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ge,Le,Se[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ye,Ge,Le,Se[me]);for(let Xe=0;Xe<Ee.length;Xe++){let Qe=Ee[Xe];V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,Ge,Le,Qe.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,Ye,Ge,Le,Qe.image[me])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),q.__version=X.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function xe(E,S,H,P,X,q){let ue=r.convert(H.format,H.colorSpace),he=r.convert(H.type),we=_(H.internalFormat,ue,he,H.colorSpace),Pe=n.get(S),fe=n.get(H);if(fe.__renderTarget=S,!Pe.__hasExternalTextures){let Se=Math.max(1,S.width>>q),Oe=Math.max(1,S.height>>q);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,q,we,Se,Oe,S.depth,0,ue,he,null):t.texImage2D(X,q,we,Se,Oe,0,ue,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),de(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,P,X,fe.__webglTexture,0,le(S)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,P,X,fe.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(E,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let P=S.depthTexture,X=P&&P.isDepthTexture?P.type:null,q=b(S.stencilBuffer,X),ue=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=le(S);de(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,q,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,E)}else{let P=S.textures;for(let X=0;X<P.length;X++){let q=P[X],ue=r.convert(q.format,q.colorSpace),he=r.convert(q.type),we=_(q.internalFormat,ue,he,q.colorSpace),Pe=le(S);H&&de(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,we,S.width,S.height):de(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,we,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,we,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=n.get(S.depthTexture);P.__renderTarget=S,(!P.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let X=P.__webglTexture,q=le(S);if(S.depthTexture.format===rr)de(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(S.depthTexture.format===br)de(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function pe(E){let S=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let P=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),P){let X=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,P.removeEventListener("dispose",X)};P.addEventListener("dispose",X),S.__depthDisposeCallback=X}S.__boundDepthTexture=P}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let P=E.texture.mipmaps;P&&P.length>0?B(S.__webglFramebuffer[0],E):B(S.__webglFramebuffer,E)}else if(H){S.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[P]),S.__webglDepthbuffer[P]===void 0)S.__webglDepthbuffer[P]=i.createRenderbuffer(),De(S.__webglDepthbuffer[P],E,!1);else{let X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[P];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,q)}}else{let P=E.texture.mipmaps;if(P&&P.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),De(S.__webglDepthbuffer,E,!1);else{let X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(E,S,H){let P=n.get(E);S!==void 0&&xe(P.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&pe(E)}function k(E){let S=E.texture,H=n.get(E),P=n.get(S);E.addEventListener("dispose",I);let X=E.textures,q=E.isWebGLCubeRenderTarget===!0,ue=X.length>1;if(ue||(P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture()),P.__version=S.version,a.memory.textures++),q){H.__webglFramebuffer=[];for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[he]=[];for(let we=0;we<S.mipmaps.length;we++)H.__webglFramebuffer[he][we]=i.createFramebuffer()}else H.__webglFramebuffer[he]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let he=0;he<S.mipmaps.length;he++)H.__webglFramebuffer[he]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ue)for(let he=0,we=X.length;he<we;he++){let Pe=n.get(X[he]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&de(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let he=0;he<X.length;he++){let we=X[he];H.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[he]);let Pe=r.convert(we.format,we.colorSpace),fe=r.convert(we.type),Se=_(we.internalFormat,Pe,fe,we.colorSpace,E.isXRRenderTarget===!0),Oe=le(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Se,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,H.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),De(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture),ye(i.TEXTURE_CUBE_MAP,S);for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)xe(H.__webglFramebuffer[he][we],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we);else xe(H.__webglFramebuffer[he],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let he=0,we=X.length;he<we;he++){let Pe=X[he],fe=n.get(Pe),Se=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Se=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,fe.__webglTexture),ye(Se,Pe),xe(H.__webglFramebuffer,E,Pe,i.COLOR_ATTACHMENT0+he,Se,0),g(Pe)&&m(Se)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(he=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,P.__webglTexture),ye(he,S),S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)xe(H.__webglFramebuffer[we],E,S,i.COLOR_ATTACHMENT0,he,we);else xe(H.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,he,0);g(S)&&m(he),t.unbindTexture()}E.depthBuffer&&pe(E)}function ee(E){let S=E.textures;for(let H=0,P=S.length;H<P;H++){let X=S[H];if(g(X)){let q=v(E),ue=n.get(X).__webglTexture;t.bindTexture(q,ue),m(q),t.unbindTexture()}}}let te=[],Z=[];function Q(E){if(E.samples>0){if(de(E)===!1){let S=E.textures,H=E.width,P=E.height,X=i.COLOR_BUFFER_BIT,q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(E),he=S.length>1;if(he)for(let Pe=0;Pe<S.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let we=E.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Pe=0;Pe<S.length;Pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Pe]);let fe=n.get(S[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,H,P,0,0,H,P,X,i.NEAREST),o===!0&&(te.length=0,Z.length=0,te.push(i.COLOR_ATTACHMENT0+Pe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(te.push(q),Z.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Pe=0;Pe<S.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Pe]);let fe=n.get(S[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&o){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function le(E){return Math.min(s.maxSamples,E.samples)}function de(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _e(E){let S=a.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function ke(E,S){let H=E.colorSpace,P=E.format,X=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==xs&&H!==Ri&&(bt.getTransfer(H)===It?(P!==on||X!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function We(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=N,this.setTexture2DArray=G,this.setTexture3D=W,this.setTextureCube=F,this.rebindTextures=Te,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=de}function ab(i,e){function t(n,s=Ri){let r,a=bt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===vr)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===on)return i.RGBA;if(n===rr)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===jh)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Pa||n===Ia)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Ml||n===wl||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Tl||n===Al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Tl)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===Il||n===Dl||n===Ll||n===kl||n===Nl||n===Fl||n===Ul||n===Bl||n===Ol||n===Gl||n===zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Vl||n===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===Yl||n===$l||n===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:ob,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new _u,m={},v=t.getContextAttributes(),_=null,b=null,A=[],M=[],I=new Me,C=null,w=new rn;w.viewport=new Ut;let x=new rn;x.viewport=new Ut;let T=[w,x],R=new el,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=A[$];return ie===void 0&&(ie=new ur,A[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=A[$];return ie===void 0&&(ie=new ur,A[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=A[$];return ie===void 0&&(ie=new ur,A[$]=ie),ie.getHandSpace()};function N($){let ie=M.indexOf($.inputSource);if(ie===-1)return;let xe=A[ie];xe!==void 0&&(xe.update($.inputSource,$.frame,c||a),xe.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",W);for(let $=0;$<A.length;$++){let ie=M[$];ie!==null&&(M[$]=null,A[$].disconnect(ie))}L=null,U=null,g.reset();for(let $ in m)delete m[$];e.setRenderTarget(_),f=null,d=null,u=null,s=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",G),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,De=null,B=null;v.depth&&(B=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?br:rr,De=v.stencil?_r:qi);let pe={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Qn(d.textureWidth,d.textureHeight,{format:on,type:Xn,depthTexture:new ca(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Qn(f.framebufferWidth,f.framebufferHeight,{format:on,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W($){for(let ie=0;ie<$.removed.length;ie++){let xe=$.removed[ie],De=M.indexOf(xe);De>=0&&(M[De]=null,A[De].disconnect(xe))}for(let ie=0;ie<$.added.length;ie++){let xe=$.added[ie],De=M.indexOf(xe);if(De===-1){for(let pe=0;pe<A.length;pe++)if(pe>=M.length){M.push(xe),De=pe;break}else if(M[pe]===null){M[pe]=xe,De=pe;break}if(De===-1)break}let B=A[De];B&&B.connect(xe)}}let F=new O,J=new O;function ae($,ie,xe){F.setFromMatrixPosition(ie.matrixWorld),J.setFromMatrixPosition(xe.matrixWorld);let De=F.distanceTo(J),B=ie.projectionMatrix.elements,pe=xe.projectionMatrix.elements,Te=B[14]/(B[10]-1),k=B[14]/(B[10]+1),ee=(B[9]+1)/B[5],te=(B[9]-1)/B[5],Z=(B[8]-1)/B[0],Q=(pe[8]+1)/pe[0],le=Te*Z,de=Te*Q,_e=De/(-Z+Q),ke=_e*-Z;if(ie.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ke),$.translateZ(_e),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),B[10]===-1)$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let We=Te+_e,E=k+_e,S=le-ke,H=de+(De-ke),P=ee*k/E*We,X=te*k/E*We;$.projectionMatrix.makePerspective(S,H,P,X,We,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ce($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ie=$.near,xe=$.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),R.near=x.near=w.near=ie,R.far=x.far=w.far=xe,(L!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,U=R.far),R.layers.mask=$.layers.mask|6,w.layers.mask=R.layers.mask&3,x.layers.mask=R.layers.mask&5;let De=$.parent,B=R.cameras;ce(R,De);for(let pe=0;pe<B.length;pe++)ce(B[pe],De);B.length===2?ae(R,w,x):R.projectionMatrix.copy(w.projectionMatrix),ye($,R,De)};function ye($,ie,xe){xe===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(xe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ar*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function($){o=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function($){return m[$]};let Ne=null;function be($,ie){if(h=ie.getViewerPose(c||a),p=ie,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let De=!1;xe.length!==R.cameras.length&&(R.cameras.length=0,De=!0);for(let k=0;k<xe.length;k++){let ee=xe[k],te=null;if(f!==null)te=f.getViewport(ee);else{let Q=u.getViewSubImage(d,ee);te=Q.viewport,k===0&&(e.setRenderTargetTextures(b,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(b))}let Z=T[k];Z===void 0&&(Z=new rn,Z.layers.enable(k),Z.viewport=new Ut,T[k]=Z),Z.matrix.fromArray(ee.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ee.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(te.x,te.y,te.width,te.height),k===0&&(R.matrix.copy(Z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),De===!0&&R.cameras.push(Z)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let k=u.getDepthInformation(xe[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(B&&B.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let k=0;k<xe.length;k++){let ee=xe[k].camera;if(ee){let te=m[ee];te||(te=new ha,m[ee]=te);let Z=u.getCameraImage(ee);te.sourceTexture=Z}}}}for(let xe=0;xe<A.length;xe++){let De=M[xe],B=A[xe];De!==null&&B!==void 0&&B.update(De,ie,c||a)}Ne&&Ne($,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}let oe=new wp;oe.setAnimationLoop(be),this.setAnimationLoop=function($){Ne=$},this.dispose=function(){}}},Cs=new Vn,cb=new Et;function hb(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,iu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?o(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,b=v.envMapRotation;_&&(g.envMap.value=_,Cs.copy(b),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),g.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(Cs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ub(i,e,t,n){let s={},r={},a=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function o(v,_){let b=_.program;n.uniformBlockBinding(v,b)}function c(v,_){let b=s[v.id];b===void 0&&(p(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",g));let A=_.program;n.updateUBOMapping(v,A);let M=e.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){let _=u();v.__bindingPointIndex=_;let b=i.createBuffer(),A=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function u(){for(let v=0;v<l;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],b=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,I=b.length;M<I;M++){let C=Array.isArray(b[M])?b[M]:[b[M]];for(let w=0,x=C.length;w<x;w++){let T=C[w];if(f(T,M,w,A)===!0){let R=T.__offset,L=Array.isArray(T.value)?T.value:[T.value],U=0;for(let N=0;N<L.length;N++){let G=L[N],W=y(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,R+U,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,b,A){let M=v.value,I=_+"_"+b;if(A[I]===void 0)return typeof M=="number"||typeof M=="boolean"?A[I]=M:A[I]=M.clone(),!0;{let C=A[I];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return A[I]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function p(v){let _=v.uniforms,b=0,A=16;for(let I=0,C=_.length;I<C;I++){let w=Array.isArray(_[I])?_[I]:[_[I]];for(let x=0,T=w.length;x<T;x++){let R=w[x],L=Array.isArray(R.value)?R.value:[R.value];for(let U=0,N=L.length;U<N;U++){let G=L[U],W=y(G),F=b%A,J=F%W.boundary,ae=F+J;b+=J,ae!==0&&A-ae<W.storage&&(b+=A-ae),R.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=b,b+=W.storage}}}let M=b%A;return M>0&&(b+=A-M),v.__size=b,v.__cache={},this}function y(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:o,update:c,dispose:m}}var ec=class{constructor(e={}){let{canvas:t=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1;this._outputColorSpace=Sn;let M=0,I=0,C=null,w=-1,x=null,T=new Ut,R=new Ut,L=null,U=new ge(0),N=0,G=t.width,W=t.height,F=1,J=null,ae=null,ce=new Ut(0,0,G,W),ye=new Ut(0,0,G,W),Ne=!1,be=new dr,oe=!1,$=!1,ie=new Et,xe=new O,De=new Ut,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Te(){return C===null?F:1}let k=n;function ee(D,K){return t.getContext(D,K)}try{let D={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tl}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),k===null){let K="webgl2";if(k=ee(K,D),k===null)throw ee(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let te,Z,Q,le,de,_e,ke,We,E,S,H,P,X,q,ue,he,we,Pe,fe,Se,Oe,Ge,Le,Ye;function V(){te=new Cv(k),te.init(),Ge=new ab(k,te),Z=new Mv(k,te,e,Ge),Q=new sb(k,te),Z.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),le=new Dv(k),de=new X_,_e=new rb(k,te,Q,de,Z,Ge,le),ke=new Sv(b),We=new Rv(b),E=new By(k),Le=new _v(k,E),S=new Pv(k,E,le,Le),H=new kv(k,S,E,le),fe=new Lv(k,Z,_e),he=new wv(de),P=new W_(b,ke,We,te,Z,Le,he),X=new hb(b,de),q=new $_,ue=new Q_(te),Pe=new vv(b,ke,We,Q,H,f,o),we=new nb(b,H,Z),Ye=new ub(k,le,Z,Q),Se=new bv(k,te,le),Oe=new Iv(k,te,le),le.programs=P.programs,b.capabilities=Z,b.extensions=te,b.properties=de,b.renderLists=q,b.shadowMap=we,b.state=Q,b.info=le}V();let ve=new bu(b,k);this.xr=ve,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let D=te.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=te.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(D){D!==void 0&&(F=D,this.setSize(G,W,!1))},this.getSize=function(D){return D.set(G,W)},this.setSize=function(D,K,se=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=D,W=K,t.width=Math.floor(D*F),t.height=Math.floor(K*F),se===!0&&(t.style.width=D+"px",t.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(G*F,W*F).floor()},this.setDrawingBufferSize=function(D,K,se){G=D,W=K,F=se,t.width=Math.floor(D*se),t.height=Math.floor(K*se),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(T)},this.getViewport=function(D){return D.copy(ce)},this.setViewport=function(D,K,se,re){D.isVector4?ce.set(D.x,D.y,D.z,D.w):ce.set(D,K,se,re),Q.viewport(T.copy(ce).multiplyScalar(F).round())},this.getScissor=function(D){return D.copy(ye)},this.setScissor=function(D,K,se,re){D.isVector4?ye.set(D.x,D.y,D.z,D.w):ye.set(D,K,se,re),Q.scissor(R.copy(ye).multiplyScalar(F).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(D){Q.setScissorTest(Ne=D)},this.setOpaqueSort=function(D){J=D},this.setTransparentSort=function(D){ae=D},this.getClearColor=function(D){return D.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,se=!0){let re=0;if(D){let j=!1;if(C!==null){let Re=C.texture.format;j=Re===_l||Re===vl||Re===xl}if(j){let Re=C.texture.type,Ue=Re===Xn||Re===qi||Re===xr||Re===_r||Re===ml||Re===gl,$e=Pe.getClearColor(),ze=Pe.getClearAlpha(),Je=$e.r,et=$e.g,qe=$e.b;Ue?(p[0]=Je,p[1]=et,p[2]=qe,p[3]=ze,k.clearBufferuiv(k.COLOR,0,p)):(y[0]=Je,y[1]=et,y[2]=qe,y[3]=ze,k.clearBufferiv(k.COLOR,0,y))}else re|=k.COLOR_BUFFER_BIT}K&&(re|=k.DEPTH_BUFFER_BIT),se&&(re|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Pe.dispose(),q.dispose(),ue.dispose(),de.dispose(),ke.dispose(),We.dispose(),H.dispose(),Le.dispose(),Ye.dispose(),P.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",hn),ve.removeEventListener("sessionend",Ii),Nn.stop()};function Ae(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let D=le.autoReset,K=we.enabled,se=we.autoUpdate,re=we.needsUpdate,j=we.type;V(),le.autoReset=D,we.enabled=K,we.autoUpdate=se,we.needsUpdate=re,we.type=j}function Ee(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function me(D){let K=D.target;K.removeEventListener("dispose",me),Xe(K)}function Xe(D){Qe(D),de.remove(D)}function Qe(D){let K=de.get(D).programs;K!==void 0&&(K.forEach(function(se){P.releaseProgram(se)}),D.isShaderMaterial&&P.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,se,re,j,Re){K===null&&(K=B);let Ue=j.isMesh&&j.matrixWorld.determinant()<0,$e=Ha(D,K,se,re,j);Q.setMaterial(re,Ue);let ze=se.index,Je=1;if(re.wireframe===!0){if(ze=S.getWireframeAttribute(se),ze===void 0)return;Je=2}let et=se.drawRange,qe=se.attributes.position,Y=et.start*Je,Ce=(et.start+et.count)*Je;Re!==null&&(Y=Math.max(Y,Re.start*Je),Ce=Math.min(Ce,(Re.start+Re.count)*Je)),ze!==null?(Y=Math.max(Y,0),Ce=Math.min(Ce,ze.count)):qe!=null&&(Y=Math.max(Y,0),Ce=Math.min(Ce,qe.count));let Ke=Ce-Y;if(Ke<0||Ke===1/0)return;Le.setup(j,re,$e,se,ze);let tt,ct=Se;if(ze!==null&&(tt=E.get(ze),ct=Oe,ct.setIndex(tt)),j.isMesh)re.wireframe===!0?(Q.setLineWidth(re.wireframeLinewidth*Te()),ct.setMode(k.LINES)):ct.setMode(k.TRIANGLES);else if(j.isLine){let He=re.linewidth;He===void 0&&(He=1),Q.setLineWidth(He*Te()),j.isLineSegments?ct.setMode(k.LINES):j.isLineLoop?ct.setMode(k.LINE_LOOP):ct.setMode(k.LINE_STRIP)}else j.isPoints?ct.setMode(k.POINTS):j.isSprite&&ct.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ct.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let He=j._multiDrawStarts,wt=j._multiDrawCounts,pt=j._multiDrawCount,ht=ze?E.get(ze).bytesPerElement:1,St=de.get(re).currentProgram.getUniforms();for(let Dt=0;Dt<pt;Dt++)St.setValue(k,"_gl_DrawID",Dt),ct.render(He[Dt]/ht,wt[Dt])}else if(j.isInstancedMesh)ct.renderInstances(Y,Ke,j.count);else if(se.isInstancedBufferGeometry){let He=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,wt=Math.min(se.instanceCount,He);ct.renderInstances(Y,Ke,wt)}else ct.render(Y,Ke)};function Ct(D,K,se){D.transparent===!0&&D.side===si&&D.forceSinglePass===!1?(D.side=pn,D.needsUpdate=!0,Fs(D,K,se),D.side=_i,D.needsUpdate=!0,Fs(D,K,se),D.side=si):Fs(D,K,se)}this.compile=function(D,K,se=null){se===null&&(se=D),m=ue.get(se),m.init(K),_.push(m),se.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),D!==se&&D.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();let re=new Set;return D.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Re=j.material;if(Re)if(Array.isArray(Re))for(let Ue=0;Ue<Re.length;Ue++){let $e=Re[Ue];Ct($e,se,j),re.add($e)}else Ct(Re,se,j),re.add(Re)}),m=_.pop(),re},this.compileAsync=function(D,K,se=null){let re=this.compile(D,K,se);return new Promise(j=>{function Re(){if(re.forEach(function(Ue){de.get(Ue).currentProgram.isReady()&&re.delete(Ue)}),re.size===0){j(D);return}setTimeout(Re,10)}te.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let yt=null;function Pn(D){yt&&yt(D)}function hn(){Nn.stop()}function Ii(){Nn.start()}let Nn=new wp;Nn.setAnimationLoop(Pn),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(D){yt=D,ve.setAnimationLoop(D),D===null?Nn.stop():Nn.start()},ve.addEventListener("sessionstart",hn),ve.addEventListener("sessionend",Ii),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(K),K=ve.getCamera()),D.isScene===!0&&D.onBeforeRender(b,D,K,C),m=ue.get(D,_.length),m.init(K),_.push(m),ie.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),be.setFromProjectionMatrix(ie,Hn,K.reversedDepth),$=this.localClippingEnabled,oe=he.init(this.clippingPlanes,$),g=q.get(D,v.length),g.init(),v.push(g),ve.enabled===!0&&ve.isPresenting===!0){let Re=b.xr.getDepthSensingMesh();Re!==null&&ns(Re,K,-1/0,b.sortObjects)}ns(D,K,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(J,ae),pe=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,pe&&Pe.addToRenderList(g,D),this.info.render.frame++,oe===!0&&he.beginShadows();let se=m.state.shadowsArray;we.render(se,D,K),oe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=g.opaque,j=g.transmissive;if(m.setupLights(),K.isArrayCamera){let Re=K.cameras;if(j.length>0)for(let Ue=0,$e=Re.length;Ue<$e;Ue++){let ze=Re[Ue];Pr(re,j,D,ze)}pe&&Pe.render(D);for(let Ue=0,$e=Re.length;Ue<$e;Ue++){let ze=Re[Ue];is(g,D,ze,ze.viewport)}}else j.length>0&&Pr(re,j,D,K),pe&&Pe.render(D),is(g,D,K);C!==null&&I===0&&(_e.updateMultisampleRenderTarget(C),_e.updateRenderTargetMipmap(C)),D.isScene===!0&&D.onAfterRender(b,D,K),Le.resetDefaultState(),w=-1,x=null,_.pop(),_.length>0?(m=_[_.length-1],oe===!0&&he.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function ns(D,K,se,re){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)se=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||be.intersectsSprite(D)){re&&De.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ie);let Ue=H.update(D),$e=D.material;$e.visible&&g.push(D,Ue,$e,se,De.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||be.intersectsObject(D))){let Ue=H.update(D),$e=D.material;if(re&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),De.copy(D.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),De.copy(Ue.boundingSphere.center)),De.applyMatrix4(D.matrixWorld).applyMatrix4(ie)),Array.isArray($e)){let ze=Ue.groups;for(let Je=0,et=ze.length;Je<et;Je++){let qe=ze[Je],Y=$e[qe.materialIndex];Y&&Y.visible&&g.push(D,Ue,Y,se,De.z,qe)}}else $e.visible&&g.push(D,Ue,$e,se,De.z,null)}}let Re=D.children;for(let Ue=0,$e=Re.length;Ue<$e;Ue++)ns(Re[Ue],K,se,re)}function is(D,K,se,re){let j=D.opaque,Re=D.transmissive,Ue=D.transparent;m.setupLightsView(se),oe===!0&&he.setGlobalState(b.clippingPlanes,se),re&&Q.viewport(T.copy(re)),j.length>0&&ss(j,K,se),Re.length>0&&ss(Re,K,se),Ue.length>0&&ss(Ue,K,se),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Pr(D,K,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new Qn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?vr:Xn,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let Re=m.state.transmissionRenderTarget[re.id],Ue=re.viewport||T;Re.setSize(Ue.z*b.transmissionResolutionScale,Ue.w*b.transmissionResolutionScale);let $e=b.getRenderTarget(),ze=b.getActiveCubeFace(),Je=b.getActiveMipmapLevel();b.setRenderTarget(Re),b.getClearColor(U),N=b.getClearAlpha(),N<1&&b.setClearColor(16777215,.5),b.clear(),pe&&Pe.render(se);let et=b.toneMapping;b.toneMapping=Ai;let qe=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),oe===!0&&he.setGlobalState(b.clippingPlanes,re),ss(D,se,re),_e.updateMultisampleRenderTarget(Re),_e.updateRenderTargetMipmap(Re),te.has("WEBGL_multisampled_render_to_texture")===!1){let Y=!1;for(let Ce=0,Ke=K.length;Ce<Ke;Ce++){let tt=K[Ce],ct=tt.object,He=tt.geometry,wt=tt.material,pt=tt.group;if(wt.side===si&&ct.layers.test(re.layers)){let ht=wt.side;wt.side=pn,wt.needsUpdate=!0,Ir(ct,se,re,He,wt,pt),wt.side=ht,wt.needsUpdate=!0,Y=!0}}Y===!0&&(_e.updateMultisampleRenderTarget(Re),_e.updateRenderTargetMipmap(Re))}b.setRenderTarget($e,ze,Je),b.setClearColor(U,N),qe!==void 0&&(re.viewport=qe),b.toneMapping=et}function ss(D,K,se){let re=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Re=D.length;j<Re;j++){let Ue=D[j],$e=Ue.object,ze=Ue.geometry,Je=Ue.group,et=Ue.material;et.allowOverride===!0&&re!==null&&(et=re),$e.layers.test(se.layers)&&Ir($e,K,se,ze,et,Je)}}function Ir(D,K,se,re,j,Re){D.onBeforeRender(b,K,se,re,j,Re),D.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),j.onBeforeRender(b,K,se,re,D,Re),j.transparent===!0&&j.side===si&&j.forceSinglePass===!1?(j.side=pn,j.needsUpdate=!0,b.renderBufferDirect(se,K,re,j,D,Re),j.side=_i,j.needsUpdate=!0,b.renderBufferDirect(se,K,re,j,D,Re),j.side=si):b.renderBufferDirect(se,K,re,j,D,Re),D.onAfterRender(b,K,se,re,j,Re)}function Fs(D,K,se){K.isScene!==!0&&(K=B);let re=de.get(D),j=m.state.lights,Re=m.state.shadowsArray,Ue=j.state.version,$e=P.getParameters(D,j.state,Re,K,se),ze=P.getProgramCacheKey($e),Je=re.programs;re.environment=D.isMeshStandardMaterial?K.environment:null,re.fog=K.fog,re.envMap=(D.isMeshStandardMaterial?We:ke).get(D.envMap||re.environment),re.envMapRotation=re.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,Je===void 0&&(D.addEventListener("dispose",me),Je=new Map,re.programs=Je);let et=Je.get(ze);if(et!==void 0){if(re.currentProgram===et&&re.lightsStateVersion===Ue)return Dr(D,$e),et}else $e.uniforms=P.getUniforms(D),D.onBeforeCompile($e,b),et=P.acquireProgram($e,ze),Je.set(ze,et),re.uniforms=$e.uniforms;let qe=re.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(qe.clippingPlanes=he.uniform),Dr(D,$e),re.needsLights=Di(D),re.lightsStateVersion=Ue,re.needsLights&&(qe.ambientLightColor.value=j.state.ambient,qe.lightProbe.value=j.state.probe,qe.directionalLights.value=j.state.directional,qe.directionalLightShadows.value=j.state.directionalShadow,qe.spotLights.value=j.state.spot,qe.spotLightShadows.value=j.state.spotShadow,qe.rectAreaLights.value=j.state.rectArea,qe.ltc_1.value=j.state.rectAreaLTC1,qe.ltc_2.value=j.state.rectAreaLTC2,qe.pointLights.value=j.state.point,qe.pointLightShadows.value=j.state.pointShadow,qe.hemisphereLights.value=j.state.hemi,qe.directionalShadowMap.value=j.state.directionalShadowMap,qe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,qe.spotShadowMap.value=j.state.spotShadowMap,qe.spotLightMatrix.value=j.state.spotLightMatrix,qe.spotLightMap.value=j.state.spotLightMap,qe.pointShadowMap.value=j.state.pointShadowMap,qe.pointShadowMatrix.value=j.state.pointShadowMatrix),re.currentProgram=et,re.uniformsList=null,et}function Kn(D){if(D.uniformsList===null){let K=D.currentProgram.getUniforms();D.uniformsList=Sr.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function Dr(D,K){let se=de.get(D);se.outputColorSpace=K.outputColorSpace,se.batching=K.batching,se.batchingColor=K.batchingColor,se.instancing=K.instancing,se.instancingColor=K.instancingColor,se.instancingMorph=K.instancingMorph,se.skinning=K.skinning,se.morphTargets=K.morphTargets,se.morphNormals=K.morphNormals,se.morphColors=K.morphColors,se.morphTargetsCount=K.morphTargetsCount,se.numClippingPlanes=K.numClippingPlanes,se.numIntersection=K.numClipIntersection,se.vertexAlphas=K.vertexAlphas,se.vertexTangents=K.vertexTangents,se.toneMapping=K.toneMapping}function Ha(D,K,se,re,j){K.isScene!==!0&&(K=B),_e.resetTextureUnits();let Re=K.fog,Ue=re.isMeshStandardMaterial?K.environment:null,$e=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xs,ze=(re.isMeshStandardMaterial?We:ke).get(re.envMap||Ue),Je=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,et=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),qe=!!se.morphAttributes.position,Y=!!se.morphAttributes.normal,Ce=!!se.morphAttributes.color,Ke=Ai;re.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ke=b.toneMapping);let tt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ct=tt!==void 0?tt.length:0,He=de.get(re),wt=m.state.lights;if(oe===!0&&($===!0||D!==x)){let gt=D===x&&re.id===w;he.setState(re,D,gt)}let pt=!1;re.version===He.__version?(He.needsLights&&He.lightsStateVersion!==wt.state.version||He.outputColorSpace!==$e||j.isBatchedMesh&&He.batching===!1||!j.isBatchedMesh&&He.batching===!0||j.isBatchedMesh&&He.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&He.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&He.instancing===!1||!j.isInstancedMesh&&He.instancing===!0||j.isSkinnedMesh&&He.skinning===!1||!j.isSkinnedMesh&&He.skinning===!0||j.isInstancedMesh&&He.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&He.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&He.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&He.instancingMorph===!1&&j.morphTexture!==null||He.envMap!==ze||re.fog===!0&&He.fog!==Re||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==he.numPlanes||He.numIntersection!==he.numIntersection)||He.vertexAlphas!==Je||He.vertexTangents!==et||He.morphTargets!==qe||He.morphNormals!==Y||He.morphColors!==Ce||He.toneMapping!==Ke||He.morphTargetsCount!==ct)&&(pt=!0):(pt=!0,He.__version=re.version);let ht=He.currentProgram;pt===!0&&(ht=Fs(re,K,j));let St=!1,Dt=!1,gn=!1,Pt=ht.getUniforms(),xt=He.uniforms;if(Q.useProgram(ht.program)&&(St=!0,Dt=!0,gn=!0),re.id!==w&&(w=re.id,Dt=!0),St||x!==D){Q.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Pt.setValue(k,"projectionMatrix",D.projectionMatrix),Pt.setValue(k,"viewMatrix",D.matrixWorldInverse);let en=Pt.map.cameraPosition;en!==void 0&&en.setValue(k,xe.setFromMatrixPosition(D.matrixWorld)),Z.logarithmicDepthBuffer&&Pt.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Pt.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),x!==D&&(x=D,Dt=!0,gn=!0)}if(j.isSkinnedMesh){Pt.setOptional(k,j,"bindMatrix"),Pt.setOptional(k,j,"bindMatrixInverse");let gt=j.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),Pt.setValue(k,"boneTexture",gt.boneTexture,_e))}j.isBatchedMesh&&(Pt.setOptional(k,j,"batchingTexture"),Pt.setValue(k,"batchingTexture",j._matricesTexture,_e),Pt.setOptional(k,j,"batchingIdTexture"),Pt.setValue(k,"batchingIdTexture",j._indirectTexture,_e),Pt.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&Pt.setValue(k,"batchingColorTexture",j._colorsTexture,_e));let _t=se.morphAttributes;if((_t.position!==void 0||_t.normal!==void 0||_t.color!==void 0)&&fe.update(j,se,ht),(Dt||He.receiveShadow!==j.receiveShadow)&&(He.receiveShadow=j.receiveShadow,Pt.setValue(k,"receiveShadow",j.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(xt.envMap.value=ze,xt.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&K.environment!==null&&(xt.envMapIntensity.value=K.environmentIntensity),Dt&&(Pt.setValue(k,"toneMappingExposure",b.toneMappingExposure),He.needsLights&&Va(xt,gn),Re&&re.fog===!0&&X.refreshFogUniforms(xt,Re),X.refreshMaterialUniforms(xt,re,F,W,m.state.transmissionRenderTarget[D.id]),Sr.upload(k,Kn(He),xt,_e)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Sr.upload(k,Kn(He),xt,_e),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Pt.setValue(k,"center",j.center),Pt.setValue(k,"modelViewMatrix",j.modelViewMatrix),Pt.setValue(k,"normalMatrix",j.normalMatrix),Pt.setValue(k,"modelMatrix",j.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let gt=re.uniformsGroups;for(let en=0,In=gt.length;en<In;en++){let Zn=gt[en];Ye.update(Zn,ht),Ye.bind(Zn,ht)}}return ht}function Va(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function Di(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,K,se){let re=de.get(D);re.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),de.get(D.texture).__webglTexture=K,de.get(D.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:se,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){let se=de.get(D);se.__webglFramebuffer=K,se.__useDefaultFramebuffer=K===void 0};let Wa=k.createFramebuffer();this.setRenderTarget=function(D,K=0,se=0){C=D,M=K,I=se;let re=!0,j=null,Re=!1,Ue=!1;if(D){let ze=de.get(D);if(ze.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(k.FRAMEBUFFER,null),re=!1;else if(ze.__webglFramebuffer===void 0)_e.setupRenderTarget(D);else if(ze.__hasExternalTextures)_e.rebindTextures(D,de.get(D.texture).__webglTexture,de.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let qe=D.depthTexture;if(ze.__boundDepthTexture!==qe){if(qe!==null&&de.has(qe)&&(D.width!==qe.image.width||D.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(D)}}let Je=D.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ue=!0);let et=de.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(et[K])?j=et[K][se]:j=et[K],Re=!0):D.samples>0&&_e.useMultisampledRTT(D)===!1?j=de.get(D).__webglMultisampledFramebuffer:Array.isArray(et)?j=et[se]:j=et,T.copy(D.viewport),R.copy(D.scissor),L=D.scissorTest}else T.copy(ce).multiplyScalar(F).floor(),R.copy(ye).multiplyScalar(F).floor(),L=Ne;if(se!==0&&(j=Wa),Q.bindFramebuffer(k.FRAMEBUFFER,j)&&re&&Q.drawBuffers(D,j),Q.viewport(T),Q.scissor(R),Q.setScissorTest(L),Re){let ze=de.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+K,ze.__webglTexture,se)}else if(Ue){let ze=K;for(let Je=0;Je<D.textures.length;Je++){let et=de.get(D.textures[Je]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Je,et.__webglTexture,se,ze)}}else if(D!==null&&se!==0){let ze=de.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ze.__webglTexture,se)}w=-1},this.readRenderTargetPixels=function(D,K,se,re,j,Re,Ue,$e=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=de.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze){Q.bindFramebuffer(k.FRAMEBUFFER,ze);try{let Je=D.textures[$e],et=Je.format,qe=Je.type;if(!Z.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-re&&se>=0&&se<=D.height-j&&(D.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+$e),k.readPixels(K,se,re,j,Ge.convert(et),Ge.convert(qe),Re))}finally{let Je=C!==null?de.get(C).__webglFramebuffer:null;Q.bindFramebuffer(k.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(D,K,se,re,j,Re,Ue,$e=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=de.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze)if(K>=0&&K<=D.width-re&&se>=0&&se<=D.height-j){Q.bindFramebuffer(k.FRAMEBUFFER,ze);let Je=D.textures[$e],et=Je.format,qe=Je.type;if(!Z.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Y=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Y),k.bufferData(k.PIXEL_PACK_BUFFER,Re.byteLength,k.STREAM_READ),D.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+$e),k.readPixels(K,se,re,j,Ge.convert(et),Ge.convert(qe),0);let Ce=C!==null?de.get(C).__webglFramebuffer:null;Q.bindFramebuffer(k.FRAMEBUFFER,Ce);let Ke=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Yf(k,Ke,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Y),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Re),k.deleteBuffer(Y),k.deleteSync(Ke),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,se=0){let re=Math.pow(2,-se),j=Math.floor(D.image.width*re),Re=Math.floor(D.image.height*re),Ue=K!==null?K.x:0,$e=K!==null?K.y:0;_e.setTexture2D(D,0),k.copyTexSubImage2D(k.TEXTURE_2D,se,0,0,Ue,$e,j,Re),Q.unbindTexture()};let rs=k.createFramebuffer(),Lr=k.createFramebuffer();this.copyTextureToTexture=function(D,K,se=null,re=null,j=0,Re=null){Re===null&&(j!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=j,j=0):Re=0);let Ue,$e,ze,Je,et,qe,Y,Ce,Ke,tt=D.isCompressedTexture?D.mipmaps[Re]:D.image;if(se!==null)Ue=se.max.x-se.min.x,$e=se.max.y-se.min.y,ze=se.isBox3?se.max.z-se.min.z:1,Je=se.min.x,et=se.min.y,qe=se.isBox3?se.min.z:0;else{let _t=Math.pow(2,-j);Ue=Math.floor(tt.width*_t),$e=Math.floor(tt.height*_t),D.isDataArrayTexture?ze=tt.depth:D.isData3DTexture?ze=Math.floor(tt.depth*_t):ze=1,Je=0,et=0,qe=0}re!==null?(Y=re.x,Ce=re.y,Ke=re.z):(Y=0,Ce=0,Ke=0);let ct=Ge.convert(K.format),He=Ge.convert(K.type),wt;K.isData3DTexture?(_e.setTexture3D(K,0),wt=k.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(_e.setTexture2DArray(K,0),wt=k.TEXTURE_2D_ARRAY):(_e.setTexture2D(K,0),wt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,K.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,K.unpackAlignment);let pt=k.getParameter(k.UNPACK_ROW_LENGTH),ht=k.getParameter(k.UNPACK_IMAGE_HEIGHT),St=k.getParameter(k.UNPACK_SKIP_PIXELS),Dt=k.getParameter(k.UNPACK_SKIP_ROWS),gn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,tt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,tt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Je),k.pixelStorei(k.UNPACK_SKIP_ROWS,et),k.pixelStorei(k.UNPACK_SKIP_IMAGES,qe);let Pt=D.isDataArrayTexture||D.isData3DTexture,xt=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){let _t=de.get(D),gt=de.get(K),en=de.get(_t.__renderTarget),In=de.get(gt.__renderTarget);Q.bindFramebuffer(k.READ_FRAMEBUFFER,en.__webglFramebuffer),Q.bindFramebuffer(k.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Zn=0;Zn<ze;Zn++)Pt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.get(D).__webglTexture,j,qe+Zn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.get(K).__webglTexture,Re,Ke+Zn)),k.blitFramebuffer(Je,et,Ue,$e,Y,Ce,Ue,$e,k.DEPTH_BUFFER_BIT,k.NEAREST);Q.bindFramebuffer(k.READ_FRAMEBUFFER,null),Q.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||D.isRenderTargetTexture||de.has(D)){let _t=de.get(D),gt=de.get(K);Q.bindFramebuffer(k.READ_FRAMEBUFFER,rs),Q.bindFramebuffer(k.DRAW_FRAMEBUFFER,Lr);for(let en=0;en<ze;en++)Pt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_t.__webglTexture,j,qe+en):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_t.__webglTexture,j),xt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gt.__webglTexture,Re,Ke+en):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gt.__webglTexture,Re),j!==0?k.blitFramebuffer(Je,et,Ue,$e,Y,Ce,Ue,$e,k.COLOR_BUFFER_BIT,k.NEAREST):xt?k.copyTexSubImage3D(wt,Re,Y,Ce,Ke+en,Je,et,Ue,$e):k.copyTexSubImage2D(wt,Re,Y,Ce,Je,et,Ue,$e);Q.bindFramebuffer(k.READ_FRAMEBUFFER,null),Q.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xt?D.isDataTexture||D.isData3DTexture?k.texSubImage3D(wt,Re,Y,Ce,Ke,Ue,$e,ze,ct,He,tt.data):K.isCompressedArrayTexture?k.compressedTexSubImage3D(wt,Re,Y,Ce,Ke,Ue,$e,ze,ct,tt.data):k.texSubImage3D(wt,Re,Y,Ce,Ke,Ue,$e,ze,ct,He,tt):D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Re,Y,Ce,Ue,$e,ct,He,tt.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Re,Y,Ce,tt.width,tt.height,ct,tt.data):k.texSubImage2D(k.TEXTURE_2D,Re,Y,Ce,Ue,$e,ct,He,tt);k.pixelStorei(k.UNPACK_ROW_LENGTH,pt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ht),k.pixelStorei(k.UNPACK_SKIP_PIXELS,St),k.pixelStorei(k.UNPACK_SKIP_ROWS,Dt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,gn),Re===0&&K.generateMipmaps&&k.generateMipmap(wt),Q.unbindTexture()},this.initRenderTarget=function(D){de.get(D).__webglFramebuffer===void 0&&_e.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?_e.setTextureCube(D,0):D.isData3DTexture?_e.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?_e.setTexture2DArray(D,0):_e.setTexture2D(D,0),Q.unbindTexture()},this.resetState=function(){M=0,I=0,C=null,Q.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var nc=111.32*Math.cos(-26.65*Math.PI/180),ic=110.9;function st(i,e){return[(i-133.35)*nc,-(e- -26.65)*ic]}function Tr(i,e){let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)}function Rp(i){let e=i.grid;return{...e,lon1:e.lon0+e.step*(e.nx-1),lat1:e.lat0-e.step*(e.ny-1),elev:Tr(i.elev,Int16Array),mask:Tr(i.mask,Uint8Array),state:Tr(i.state,Uint8Array),rain:Tr(i.rain,Uint8Array),coastKm:Tr(i.coastKm,Uint8Array),seaKm:Tr(i.seaKm,Uint8Array),states:i.states,borders:i.borders,places:i.places,sites:i.sites,landmarks:i.landmarks,lakes:i.lakes,rivers:i.rivers,sources:i.sources}}function Ci(i,e){let t=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function db(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),l=r*r*(3-2*r),o=Ci(t,n),c=Ci(t+1,n),h=Ci(t,n+1),u=Ci(t+1,n+1);return o+(c-o)*a+(h-o)*l+(o-c-h+u)*a*l}function Yn(i,e,t=4){let n=0,s=.5,r=1,a=0;for(let l=0;l<t;l++)n+=s*db(i*r,e*r),a+=s,s*=.5,r*=2.03;return n/a*2-1}function dt(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var qt=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Cp(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let a=t[s][0],l=t[s][1],o=t[r][0],c=t[r][1];l>e!=c>e&&i<(o-a)*(e-l)/(c-l)+a&&(n=!n)}return n}var Ze={desert:0,scrub:1,farm:2,bush:3,tropical:4,alpine:5,coast:6,urban:7},sc=8,fb={metropolis:34,capital:20,city:9,town:4,village:2};function Pp(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function wu(i){return typeof window>"u"?null:i==="sa3"?window.OZ_REGIONS_SA3||window.OZ_REGIONS||null:i==="abs"&&window.OZ_REGIONS||null}function Su(i){let e=Pp(i.region);return i.idBytes===2?new Uint16Array(e.buffer):e}var rc=class{constructor(e){this.G=e;let{nx:t,ny:n}=e;this.N=t*n,this.lon=new Float32Array(this.N),this.lat=new Float32Array(this.N),this.X=new Float32Array(this.N),this.Z=new Float32Array(this.N),this.Y=new Float32Array(this.N);for(let o=0;o<n;o++)for(let c=0;c<t;c++){let h=o*t+c,u=e.lon0+c*e.step,d=e.lat0-o*e.step;this.lon[h]=u,this.lat[h]=d;let[f,p]=st(u,d);this.X[h]=f,this.Z[h]=p}let[s,r]=st(e.lon0,e.lat0),[a,l]=st(e.lon1,e.lat1);this.x0=s,this.z0=r,this.dx=(a-s)/(t-1),this.dz=(l-r)/(n-1),this.bounds={x0:s,z0:r,x1:a,z1:l},this.weights=new Float32Array(this.N*sc),this.lakeType=new Uint8Array(this.N),this.noise=new Float32Array(this.N),this.noise2=new Float32Array(this.N);for(let o=0;o<this.N;o++)this.noise[o]=Yn(this.lon[o]*.9,this.lat[o]*.9,4),this.noise2[o]=Yn(this.lon[o]*7.3+50,this.lat[o]*7.3,2);this._lakes(),this._borderDistance(),this._buildGeometry()}_lakes(){let e=this.G,{nx:t}=e;for(let n of e.lakes||[]){let s=n.ring,r=1e9,a=-1e9,l=1e9,o=-1e9;for(let[p,y]of s)r=Math.min(r,p),a=Math.max(a,p),l=Math.min(l,y),o=Math.max(o,y);let c=Math.max(0,Math.floor((r-e.lon0)/e.step)),h=Math.min(t-1,Math.ceil((a-e.lon0)/e.step)),u=Math.max(0,Math.floor((e.lat0-o)/e.step)),d=Math.min(e.ny-1,Math.ceil((e.lat0-l)/e.step)),f=!1;for(let p=u;p<=d;p++)for(let y=c;y<=h;y++){let g=p*t+y;Cp(this.lon[g],this.lat[g],s)&&(this.lakeType[g]=9,e.rain[g]<70&&(f=!0))}for(let p=u;p<=d;p++)for(let y=c;y<=h;y++){let g=p*t+y;this.lakeType[g]===9&&(this.lakeType[g]=f?1:2)}}}_borderDistance(e=null){let t=this.G,{nx:n,ny:s}=t,r=this.N,a=new Float32Array(r).fill(1e6),l=e||t.state,o=t.mask;for(let d=1;d<s-1;d++)for(let f=1;f<n-1;f++){let p=d*n+f;if(o[p]<128)continue;let y=l[p];(o[p+1]>=128&&l[p+1]!==y||o[p-1]>=128&&l[p-1]!==y||o[p+n]>=128&&l[p+n]!==y||o[p-n]>=128&&l[p-n]!==y)&&(a[p]=0)}let c=Math.abs(this.dx),h=Math.abs(this.dz),u=Math.hypot(c,h);for(let d=1;d<s;d++)for(let f=1;f<n-1;f++){let p=d*n+f;a[p]=Math.min(a[p],a[p-1]+c,a[p-n]+h,a[p-n-1]+u,a[p-n+1]+u)}for(let d=s-2;d>=0;d--)for(let f=n-2;f>0;f--){let p=d*n+f;a[p]=Math.min(a[p],a[p+1]+c,a[p+n]+h,a[p+n+1]+u,a[p+n-1]+u)}if(e)return a;this.borderKm=a}_regions(e){let t=this.G,n=e.terrain,s=[n.regions,n.regionSpacingKm,n.regionSource].join();if(this._regKey===s)return;if(this._regKey=s,!n.regions){this.regionKm=new Float32Array(this.N).fill(1e6);return}let r=wu(n.regionSource);if(r){if(this._absCache=this._absCache||{},!this._absCache[n.regionSource]){let u=new Float32Array(this.N),d=new Int16Array(Pp(r.field).buffer);for(let f=0;f<this.N;f++)u[f]=d[f]/10;this._absCache[n.regionSource]={km:u,rid:Su(r),names:r.names}}let h=this._absCache[n.regionSource];this.regionKm=h.km,this.regionIds=h.rid,this.regionNames=h.names,this.regionCount=r.names.length;return}this.regionIds=null;let a=[];for(let h of t.places||[]){let[u,d]=st(h.lon,h.lat),f=this.indexAt(u,d);f>=0&&t.mask[f]>100&&a.push({x:u,z:d,s:t.state[f]})}let l=n.regionSpacingKm,o=this.bounds;for(let h=o.z0;h<o.z1;h+=l)for(let u=o.x0;u<o.x1;u+=l){let d=u+(Ci(Math.round(u),Math.round(h))-.5)*l*.7,f=h+(Ci(Math.round(h),Math.round(u)+3)-.5)*l*.7,p=this.indexAt(d,f);p<0||t.mask[p]<200||a.some(y=>Math.hypot(y.x-d,y.z-f)<l*.75)||a.push({x:d,z:f,s:t.state[p]})}if(!this.noiseB){this.noiseB=new Float32Array(this.N),this.wob=new Float32Array(this.N*2);for(let h=0;h<this.N;h++)this.noiseB[h]=Yn(this.lon[h]*.9+31,this.lat[h]*.9-7,3),this.wob[h*2]=Yn(this.lon[h]*3.1+11,this.lat[h]*3.1,2),this.wob[h*2+1]=Yn(this.lon[h]*3.1,this.lat[h]*3.1+19,2)}let c=new Float32Array(this.N).fill(1e6);for(let h=0;h<this.N;h++){if(t.mask[h]<40)continue;let u=t.state[h],d=this.X[h]+this.noise[h]*l*.09+this.wob[h*2]*4,f=this.Z[h]+this.noiseB[h]*l*.09+this.wob[h*2+1]*4,p=1e12,y=1e12,g=-1,m=-1;for(let v=0;v<a.length;v++){let _=a[v];if(_.s!==u)continue;let b=(_.x-d)**2+(_.z-f)**2;b<p?(y=p,m=g,p=b,g=v):b<y&&(y=b,m=v)}if(m>=0){let v=a[g],_=a[m];c[h]=(y-p)/(2*Math.hypot(v.x-_.x,v.z-_.z))*(g<m?1:-1)}}this.regionCount=a.length,this.regionKm=c}_stateKm(){if(this.stateKm)return this.stateKm;let e=[];for(let n of this.G.borders||[])for(let s=0;s<n.length-1;s++){let[r,a]=st(n[s][0],n[s][1]),[l,o]=st(n[s+1][0],n[s+1][1]);e.push([r,a,l,o,Math.min(r,l),Math.max(r,l),Math.min(a,o),Math.max(a,o)])}let t=new Float32Array(this.N);for(let n=0;n<this.N;n++){let s=this.borderKm[n];if(s>45||this.G.mask[n]<40){t[n]=s;continue}let r=this.X[n],a=this.Z[n],l=1e9;for(let o of e){if(r<o[4]-50||r>o[5]+50||a<o[6]-50||a>o[7]+50)continue;let c=o[2]-o[0],h=o[3]-o[1],u=c*c+h*h||1,d=Math.max(0,Math.min(1,((r-o[0])*c+(a-o[1])*h)/u)),f=Math.hypot(r-o[0]-c*d,a-o[1]-h*d);f<l&&(l=f)}t[n]=Math.min(l,s+6)}return this.stateKm=t,t}_buildGeometry(){let{nx:e,ny:t}=this.G,n=new Rt;this.pos=new Float32Array(this.N*3),this.col=new Float32Array(this.N*3);for(let a=0;a<this.N;a++)this.pos[a*3]=this.X[a],this.pos[a*3+2]=this.Z[a];let s=new Uint32Array((e-1)*(t-1)*6),r=0;for(let a=0;a<t-1;a++)for(let l=0;l<e-1;l++){let o=a*e+l,c=o+1,h=o+e,u=h+1;l+a&1?(s[r++]=o,s[r++]=h,s[r++]=c,s[r++]=c,s[r++]=h,s[r++]=u):(s[r++]=o,s[r++]=h,s[r++]=u,s[r++]=o,s[r++]=u,s[r++]=c)}n.setIndex(new rt(s,1)),n.setAttribute("position",new rt(this.pos,3)),n.setAttribute("color",new rt(this.col,3)),this.geometry=n,this.aFarm=new Float32Array(this.N),this.aDesert=new Float32Array(this.N),this.aUrban=new Float32Array(this.N),n.setAttribute("aUrban",new rt(this.aUrban,1)),this.aGroove=new Float32Array(this.N).fill(1e4),this.aStateD=new Float32Array(this.N).fill(1e4),n.setAttribute("aGroove",new rt(this.aGroove,1)),n.setAttribute("aStateD",new rt(this.aStateD,1)),n.setAttribute("aFarm",new rt(this.aFarm,1)),n.setAttribute("aDesert",new rt(this.aDesert,1)),this.aRelief=this._relief(),n.setAttribute("aRelief",new rt(this.aRelief,1)),this.material=new kt({vertexColors:!0,roughness:.95,metalness:0}),this.uniforms={uPatch:{value:.5},uPatchKm:{value:20},uDune:{value:.5},uCamDist:{value:1e3},uNight:{value:0},uGrain:{value:0},uGW:{value:0},uGDark:{value:0},uEarth:{value:new ge("#4a3a28")},uLinePx:{value:0},uStatePx:{value:0},uLineDark:{value:.3},uStateCol:{value:new ge("#5a4a3a")},uStateAlpha:{value:.8},uStateHalo:{value:.1},uRelief:{value:0},uReliefFar:{value:0},uRock:{value:0},uMottle:{value:0},uRockCol:{value:new ge("#8a5a40")},uSunDir:{value:new O(-.6,.55,-.6).normalize()}},this.material.onBeforeCompile=a=>{Object.assign(a.uniforms,this.uniforms),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aFarm; attribute float aDesert; attribute float aUrban; attribute float aGroove; attribute float aStateD; attribute float aRelief; varying float vRelief; varying vec3 vN; varying float vGroove; varying float vStateD; varying float vFarm; varying float vDesert; varying float vUrban; varying vec3 vWP;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vFarm = aFarm; vDesert = aDesert; vUrban = aUrban; vGroove = aGroove; vStateD = aStateD; vRelief = aRelief; vN = objectNormal; vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uPatch, uPatchKm, uDune, uCamDist, uNight, uGrain, uGW, uGDark; uniform vec3 uEarth;
          uniform float uLinePx, uStatePx, uLineDark, uStateAlpha, uStateHalo; uniform vec3 uStateCol;
          uniform float uRelief, uReliefFar, uRock, uMottle; uniform vec3 uRockCol, uSunDir; varying float vRelief; varying vec3 vN; varying float vGroove; varying float vStateD; varying float vFarm; varying float vDesert; varying float vUrban; varying vec3 vWP;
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
            // terrain texture that stays readable from far away (it scales with zoom instead of fading):
            //  - relief shading from the slope, exaggerated more the further out you are, so ranges and canyons show
            //  - rugged ground (real local relief) gets a crag / rock texture whose size follows the camera distance
            //  - a broad mottle so big flat areas are not one flat colour
            {
              float zf = smoothstep(300.0, 4500.0, uCamDist);
              if (uRelief > 0.0) {
                float k = 1.0 + uReliefFar * zf;
                vec3 n = normalize(vec3(vN.x * k, vN.y, vN.z * k));
                float sh = dot(n, uSunDir) - uSunDir.y;               // 0 on flat ground
                diffuseColor.rgb *= clamp(1.0 + sh * uRelief * (0.8 + 0.8 * zf), 0.55, 1.45);
              }
              if (uRock > 0.0 && vRelief > 0.02) {
                float sc = max(6.0, uCamDist * 0.006);                 // pattern size in km, about constant on screen
                vec2 rp = vWP.xz / sc;
                float c1 = tn(rp), c2 = tn(rp * 2.7 + 9.1), c3 = tn(rp * 6.3 + 3.7);
                float crag = c1 * 0.55 + c2 * 0.3 + c3 * 0.15;
                float rk = smoothstep(0.05, 0.5, vRelief) * uRock;
                float strata = 0.5 + 0.5 * sin(vWP.y * 2.2 + c1 * 4.0);   // banded rock on high rugged ground
                vec3 rc = mix(diffuseColor.rgb, uRockCol * (0.85 + 0.3 * strata), 0.55);
                diffuseColor.rgb = mix(diffuseColor.rgb, rc * (0.75 + 0.5 * crag), rk * smoothstep(0.35, 0.6, crag + vRelief * 0.4));
              }
              if (uMottle > 0.0) {
                float m = tn(vWP.xz / 160.0) * 0.6 + tn(vWP.xz / 55.0 + 4.0) * 0.4;
                diffuseColor.rgb *= 1.0 + (m - 0.5) * uMottle * (0.5 + zf);
              }
            }
            // carved grooves between territories: a dark earthen core with a light bevelled lip (Vassalia look)
            if (uLinePx > 0.0 || uStatePx > 0.0) {
              // soft style: thin, even-width lines (about the same on screen at every zoom),
              // territories as a gentle darkening of the ground, states as a fine coloured line with a faint halo
              float kmPx = uCamDist * 0.00068;
              float gv = abs(vGroove), aa = max(fwidth(gv), kmPx * 0.6);
              float hw = uLinePx * kmPx * 0.5;
              float tl = (1.0 - smoothstep(hw - aa, hw + aa, gv)) * step(0.001, uLinePx);
              diffuseColor.rgb *= 1.0 - tl * uLineDark;
              float aS = max(fwidth(vStateD), kmPx * 0.6), hs = uStatePx * kmPx * 0.5;
              float sl = (1.0 - smoothstep(hs - aS, hs + aS, vStateD)) * step(0.001, uStatePx);
              float halo = 1.0 - smoothstep(hs, hs * 5.0 + aS, vStateD);
              diffuseColor.rgb *= 1.0 - halo * uStateHalo;
              diffuseColor.rgb = mix(diffuseColor.rgb, uStateCol, sl * uStateAlpha);
            } else if (uGDark > 0.0) {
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
          }`)},this.mesh=new Tt(n,this.material),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}_relief(){let e=this.G,t=e.nx,n=e.ny,s=new Float32Array(this.N),r=e.elev,a=2;for(let l=0;l<n;l++)for(let o=0;o<t;o++){let c=l*t+o;if(e.mask[c]<128)continue;let h=1e9,u=-1e9;for(let d=-a;d<=a;d++){let f=l+d;if(!(f<0||f>=n))for(let p=-a;p<=a;p++){let y=o+p;if(y<0||y>=t)continue;let g=r[f*t+y];g<h&&(h=g),g>u&&(u=g)}}s[c]=Math.min(1,Math.max(0,(u-h-60)/500))}return s}applyTexture(e){let t=e.terrain,n=this.uniforms;n.uRelief.value=t.reliefShade??0,n.uReliefFar.value=t.reliefFar??0,n.uRock.value=t.rockTexture??0,n.uMottle.value=t.mottle??0,n.uRockCol.value.set(e.palette.rockFace||e.rocks.colour||"#8a5a40")}applyLines(e){let t=e.terrain,n=this.uniforms,s=t.lineStyle==="soft";n.uLinePx.value=s&&t.regions?t.territoryLinePx:0,n.uStatePx.value=s?t.stateLinePx:0,n.uLineDark.value=t.territoryLineDark,n.uStateAlpha.value=t.stateLineAlpha,n.uStateHalo.value=t.stateLineHalo,n.uStateCol.value.set(e.palette.stateLine||"#5a4a3a")}updateHeights(e){let t=this.G,n=e.terrain,s=n.elevationExaggeration;this._regions(e);let r=n.grooveKm||0,a=n.grooveDepth||0,l=this.regionKm,o=this._stateKm(),c=n.coastCliff?3.2:1.6;for(let h=0;h<this.N;h++){let u=t.mask[h]/255,d=t.elev[h],f=(u-.5)*2,p;if(f>=0){let y=Math.min(1,f*c),g=Math.max(d,0)/1e3*s;if(p=y*(n.landLift+g),this.lakeType[h]&&(p=Math.min(p,n.landLift*.6+g*.9)),r>0&&a>0&&n.lineStyle!=="soft"){let m=1-qt(0,r*.7,Math.abs(l[h])),v=1-qt(0,r*.9,o[h]);p-=a*Math.max(m,v*1.3)*y,p=Math.max(p,.04)}}else{let y=Math.min(1,-f*c),g=Math.min(-.5,Math.min(d,0)/1e3*s*.05*n.seabedScale);p=y*g}this.Y[h]=p,this.pos[h*3+1]=p,this.aGroove[h]=Math.max(-1e4,Math.min(l[h],1e4)),this.aStateD[h]=Math.min(o[h],1e4)}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aGroove.needsUpdate=!0,this.geometry.attributes.aStateD.needsUpdate=!0,this.uniforms.uGW.value=r,this.uniforms.uGDark.value=r>0?n.grooveDark:0,this.uniforms.uEarth.value.set(e.palette.earth||"#4a3a28"),this.applyLines(e),this.applyTexture(e),this.geometry.computeVertexNormals(),this.geometry.computeBoundingSphere(),this.material.flatShading=!!n.flatShading,this.material.roughness=n.roughness,this.material.needsUpdate=!0}updateBiomes(e){let t=this.G,n=e.biomes,s=this.weights,r=Math.max(.005,n.softness),a=(o,c)=>qt(o-r,o+r,c),l=this._urbanField();for(let o=0;o<this.N;o++){let c=o*sc;for(let C=0;C<sc;C++)s[c+C]=0;if(t.mask[o]<40)continue;let h=this.lat[o],u=t.elev[o],d=Math.sqrt(t.rain[o]/255)+this.noise[o]*n.zoneNoise,f=qt(n.tropicLatitude-2.5,n.tropicLatitude+2.5,h+this.noise[o]*1.5),p=1-a(n.desertMaxRain,d),y=a(n.desertMaxRain,d)*(1-a(n.scrubMaxRain,d)),g=a(n.scrubMaxRain,d)*(1-a(n.bushMinRain,d)),m=a(n.bushMinRain,d),v=qt(700,1e3,u);s[c+Ze.desert]=p,s[c+Ze.scrub]=y,s[c+Ze.farm]=g*(1-f)*(1-v),s[c+Ze.bush]=m*(1-f)+g*(1-f)*v,s[c+Ze.tropical]=(g+m)*f;let _=n.alpineStartM-(h<-40?250:0),b=qt(_-150,_+150,u+this.noise2[o]*120),A=(1-qt(n.coastWidthKm*.5,n.coastWidthKm,t.coastKm[o]*2+this.noise2[o]*4))*(1-qt(30,120,u)),M=l[o],I=(1-b)*(1-A)*(1-M);for(let C=0;C<5;C++)s[c+C]*=I;s[c+Ze.alpine]=b*(1-M),s[c+Ze.coast]=A*(1-b)*(1-M),s[c+Ze.urban]=M}}_urbanField(){let e=this.G,t=new Float32Array(this.N);for(let n of e.places||[]){let s=fb[n.tier]||3,r=Math.round((n.lon-e.lon0)/e.step),a=Math.round((e.lat0-n.lat)/e.step),l=Math.ceil(s/5.5)+1,[o,c]=st(n.lon,n.lat);for(let h=a-l;h<=a+l;h++)for(let u=r-l;u<=r+l;u++){if(u<0||h<0||u>=e.nx||h>=e.ny)continue;let d=h*e.nx+u,f=Math.hypot(this.X[d]-o,this.Z[d]-c)+this.noise2[d]*s*.3;t[d]=Math.max(t[d],(1-qt(s*.35,s,f))*.85)}}return t}updateColours(e,t){let n=this.G,s=e.palette,r=e.terrain,a=e.biomes,l=this.weights,o=R=>new ge(R),c={desert:o(s.desert),scrub:o(s.scrub),farm:o(s.farmland),farmWet:o(s.farmlandWet),farmAlt:o(s.farmlandAlt),bush:o(s.bush),trop:o(s.tropical),tropDry:o(s.tropicalDry),alpine:o(s.alpine),snow:o(s.snow),coast:o(s.coast),urban:o(s.urban),salt:o(s.saltLake),fresh:o(s.freshLake)},h=R=>.5+.5*Math.cos(2*Math.PI*(t-R)/12),u=qt(.45,.95,h(7.5)),d=h(8.5),f=h(2),p=c.farm.clone().lerp(c.farmWet,d),y=c.farmAlt.clone().lerp(c.farmWet.clone().multiplyScalar(.85),d*.8),g=c.tropDry.clone().lerp(c.trop,.35+.65*f),m=n.states.map(R=>o(s.stateColours[R.code]||"#ffffff")),v=a.patchSizeKm,_=a.patchwork,b=new ge,A=this.col,M=o(s.oceanDeep),I=o(s.oceanShallow),C=a.landSat??1,w=a.landDim??1,x=(r.grooveKm>0?r.grooveDark:0)||0,T=o(s.earth||"#4a3a28");this.regionKm||this._regions(e);for(let R=0;R<this.N;R++){let L=R*sc,U=0,N=0,G=0;if(n.mask[R]<40){b.copy(I).lerp(M,Math.min(1,-n.elev[R]/400)),A[R*3]=b.r*.8,A[R*3+1]=b.g*.8,A[R*3+2]=b.b*.8;continue}b.copy(p).lerp(y,.5+.5*this.noise2[R]*_);let W=l[L+Ze.farm];U+=l[L]*c.desert.r+l[L+1]*c.scrub.r+W*b.r+l[L+3]*c.bush.r+l[L+4]*g.r,N+=l[L]*c.desert.g+l[L+1]*c.scrub.g+W*b.g+l[L+3]*c.bush.g+l[L+4]*g.g,G+=l[L]*c.desert.b+l[L+1]*c.scrub.b+W*b.b+l[L+3]*c.bush.b+l[L+4]*g.b;let F=l[L+Ze.alpine];if(F>0){let be=u*qt(a.alpineStartM+50-(this.lat[R]<-40?250:0),a.alpineStartM+550,n.elev[R]+this.noise2[R]*150);b.copy(c.alpine).lerp(c.snow,be),U+=F*b.r,N+=F*b.g,G+=F*b.b}let J=l[L+Ze.coast],ae=l[L+Ze.urban];U+=J*c.coast.r+ae*c.urban.r,N+=J*c.coast.g+ae*c.urban.g,G+=J*c.coast.b+ae*c.urban.b;let ce=l[L]+l[L+1]+W+l[L+3]+l[L+4]+F+J+ae||1;if(this.aFarm[R]=this.lakeType[R]?0:W/ce,this.aDesert[R]=this.lakeType[R]?0:(l[L]+l[L+1]*.5)/ce,this.aUrban[R]=ae/ce,U/=ce,N/=ce,G/=ce,this.lakeType[R]===1){let be=this.noise2[R],oe=Ci(R,13),$=Math.max(0,be)*.55,ie=Math.max(0,-be)*.4+oe*.08;U=c.salt.r*(1-ie*.25)+(.86-c.salt.r)*$,N=c.salt.g*(1-ie*.3)+(.66-c.salt.g)*$,G=c.salt.b*(1-ie*.35)+(.64-c.salt.b)*$}else this.lakeType[R]===2&&(U=c.fresh.r,N=c.fresh.g,G=c.fresh.b);let ye=m[n.state[R]-1];if(ye){let be=r.borderTint*(1-qt(0,r.borderBandKm,this.borderKm[R])),oe=Math.min(1,r.stateWash+be);U+=(ye.r-U)*oe,N+=(ye.g-N)*oe,G+=(ye.b-G)*oe}if(C!==1||w!==1){let be=.3*U+.59*N+.11*G;U=(be+(U-be)*C)*w,N=(be+(N-be)*C)*w,G=(be+(G-be)*C)*w}if(x>0){let be=r.coastCliff?1-qt(.55,.85,n.mask[R]/255):0,oe=Math.min(1,be*x);U+=(T.r-U)*oe,N+=(T.g-N)*oe,G+=(T.b-G)*oe}let Ne=1+this.noise2[R]*a.colourVariation+(Ci(R,7)-.5)*a.colourVariation*.6;A[R*3]=U*Ne,A[R*3+1]=N*Ne,A[R*3+2]=G*Ne}this.geometry.attributes.color.needsUpdate=!0,this.geometry.attributes.aFarm.needsUpdate=!0,this.geometry.attributes.aDesert.needsUpdate=!0,this.geometry.attributes.aUrban.needsUpdate=!0,this.uniforms.uPatch.value=_,this.uniforms.uPatchKm.value=v,this.uniforms.uDune.value=a.duneStreaks??.5,this.uniforms.uGrain.value=a.grain??0}_cell(e,t){let n=(e-this.x0)/this.dx,s=(t-this.z0)/this.dz;return[n,s]}heightAt(e,t){let{nx:n,ny:s}=this.G,[r,a]=this._cell(e,t),l=Math.floor(r),o=Math.floor(a);if(l<0||o<0||l>=n-1||o>=s-1)return-1;let c=r-l,h=a-o,u=o*n+l,d=this.Y;return(d[u]*(1-c)+d[u+1]*c)*(1-h)+(d[u+n]*(1-c)+d[u+n+1]*c)*h}indexAt(e,t){let{nx:n,ny:s}=this.G,[r,a]=this._cell(e,t),l=Math.round(r),o=Math.round(a);return l<0||o<0||l>=n||o>=s?-1:o*n+l}slopeAt(e,t){return Math.hypot(this.heightAt(e+3,t)-this.heightAt(e-3,t),this.heightAt(e,t+3)-this.heightAt(e,t-3))/(2*3)}};var La={kurrajong:{colour:"#f2b632",icon:"\u{1F33E}",short:"Kurrajong Downs",blurb:"Farm management. Two-year story, four endings. Relocated to the Darling Downs, QLD."},mountainside:{colour:"#7cc8ff",icon:"\u{1F3D4}",short:"Mountainside",blurb:"Property developer in Jindabyne NSW. Five acts, 16 chapters."},restaurants:{colour:"#ff6f59",icon:"\u{1F37D}",short:"Coastal Restaurants",blurb:"New: fine dining, high-volume mid-tier and a bar on Victoria's Surf Coast."},mine:{colour:"#ff9f1c",icon:"\u26CF",short:"Pilbara Mine",blurb:"New: iron ore in the Hamersley Range, WA. China demand, AUD, cyclone season."},vineyard:{colour:"#b04a8c",icon:"\u{1F347}",short:"Barossa Vineyard",blurb:"New: wine oversupply, falling demand and the legacy of China tariffs, SA."}},ac=class{constructor(e,t,n){this.group=new Bt,e.add(this.group),this.items=[];let s=new ot(1,1,.35,6).rotateX(Math.PI/2),r=new ot(.06,.06,1,6).translate(0,.5,0),a=new va(.8,1,40).rotateX(-Math.PI/2);for(let l of n){let o=La[l.id]||{colour:"#ffffff",short:l.name},[c,h]=st(l.lon,l.lat),u=Math.max(0,t.heightAt(c,h)),d=new Bt;d.position.set(c,u,h);let f=new ge(o.colour),p=new Tt(s,new kt({color:f,emissive:f,emissiveIntensity:.35,roughness:.4,metalness:.2})),y=new Tt(new ot(1.12,1.12,.25,6).rotateX(Math.PI/2),new kt({color:"#fff6e0",roughness:.5})),g=new Tt(r,new kt({color:"#fff6e0"})),m=new Tt(a,new Wn({color:f,transparent:!0,opacity:.8,depthWrite:!1}));m.renderOrder=3;let v=new Bt;v.add(y,p),d.add(g,v,m),p.userData.site=l,y.userData.site=l,this.group.add(d),this.items.push({site:l,style:o,group:d,head:v,pole:g,ring:m,token:p,rim:y,base:new O(c,u,h)})}this.pickables=this.items.flatMap(l=>[l.token,l.rim]),this.selected=null}update(e,t,n,s){let r=e.markers,a=r.scale*je.clamp(n/55,2,60);for(let l of this.items){let o=this.selected===l.site.id,c=a*(o?1.25:1);l.pole.scale.set(c,c*3.2,c),l.head.position.y=c*3.2+c*.9,l.head.scale.setScalar(c),l.head.lookAt(t.position.x,l.base.y+l.head.position.y,t.position.z),l.head.position.y+=Math.sin(s*2+l.base.x)*c*.15*r.pulse;let h=(s*.6*Math.max(.2,r.pulse)+l.base.x*.01)%1;l.ring.scale.setScalar(c*(1+h*2.2)),l.ring.material.opacity=(1-h)*.85*(r.pulse>0?1:.5),l.ring.position.y=.4}}},oc=class{constructor(e,t,n){this.root=e,this.list=[];let s=t,r={NSW:[.6,.6],QLD:[1.2,1.5],WA:[.8,0],TAS:[0,.1],VIC:[.3,.15],NT:[0,0],SA:[-.3,.6],ACT:[0,0]},a=n.states.map(()=>[0,0,0]);for(let l=0;l<s.N;l++)if(n.mask[l]>200){let o=a[n.state[l]-1];o[0]+=s.lon[l],o[1]+=s.lat[l],o[2]++}n.states.forEach((l,o)=>{if(l.code==="ACT")return;let c=a[o];if(!c[2])return;let[h,u]=r[l.code]||[0,0];this._add("state",l.name.toUpperCase(),c[0]/c[2]+h,c[1]/c[2]+u,s)});for(let l of["abs","sa3"]){let o=wu(l);if(!o||l==="sa3"&&o===window.OZ_REGIONS)continue;let c=Su(o),h=o.names.length,u=Array.from({length:h+1},()=>[0,0,0]);for(let d=0;d<c.length;d++){let f=c[d];f&&n.mask[d]>200&&(u[f][0]+=s.lon[d],u[f][1]+=s.lat[d],u[f][2]++)}o.names.forEach((d,f)=>{let p=u[f+1];if(!p[2]||d.name.startsWith("Greater")||d.name==="Australian Capital Territory")return;let y=d.name.replace(/^(Western Australia|South Australia|Northern Territory|Queensland) - /,"").replace(" exc Newcastle",""),g=this._add("region",y,p[0]/p[2],p[1]/p[2]-(l==="sa3"?.1:.35),s);g.src=l,g.cells=p[2]})}for(let l of n.places||[]){let o=l.tier==="metropolis"?"metro":l.tier==="capital"?"capital":l.tier==="city"?"city":"town";this._add(o,l.name,l.lon,l.lat,s)}}_add(e,t,n,s,r){let a=document.createElement("div");a.className="lbl lbl-"+e,a.textContent=t,this.root.appendChild(a);let[l,o]=st(n,s),c={kind:e,el:a,pos:new O(l,Math.max(0,r.heightAt(l,o))+.5,o)};return this.list.push(c),c}addSite(e,t){let n=document.createElement("div");n.className="lbl lbl-site",n.innerHTML=`<span class="dot" style="background:${e.style.colour}"></span>${e.style.icon||""} ${e.style.short}`,n.addEventListener("click",r=>{r.stopPropagation(),t(e.site)}),this.root.appendChild(n);let s={kind:"site",el:n,pos:e.base,item:e};this.list.push(s)}update(e,t,n,s,r){let a=e.labels,l=new O;for(let o of this.list){let c=1;if(o.kind==="state")c=a.states?je.smoothstep(n,a.stateFadeKm*.6,a.stateFadeKm):0;else if(o.kind==="metro")c=a.cities?1-je.smoothstep(n,a.cityFadeKm*2.2,a.cityFadeKm*3):0;else if(o.kind==="capital")c=a.cities?1-je.smoothstep(n,a.cityFadeKm,a.cityFadeKm*1.4):0;else if(o.kind==="city")c=a.cities?1-je.smoothstep(n,a.cityFadeKm*.45,a.cityFadeKm*.6):0;else if(o.kind==="town")c=a.cities?1-je.smoothstep(n,a.cityFadeKm*.18,a.cityFadeKm*.25):0;else if(o.kind==="site")c=e.markers.showLabels?1:0;else if(o.kind==="region"){let h=o.src==="sa3"?je.clamp(Math.sqrt(o.cells)*90,500,3e3):3e3;c=e.terrain.regions&&e.terrain.regionSource===o.src&&a.regions!==!1?je.smoothstep(n,120,250)*(1-je.smoothstep(n,h*.8,h)):0}if(o.kind==="site"?l.copy(o.item.base).setY(o.item.base.y+o.item.head.position.y+o.item.head.scale.y*1.6):l.copy(o.pos),l.project(t),c<.02||l.z>1||l.x<-1.1||l.x>1.1||l.y<-1.1||l.y>1.1){o.el.style.display="none";continue}o.el.style.display="block",o.el.style.opacity=c.toFixed(2),o.el.style.transform=`translate(-50%, -100%) translate(${(l.x+1)/2*s}px, ${(1-l.y)/2*r}px)`}}};var Ar={kurrajong:{lon:151.26,lat:-27.18,colour:"#e0b040",icon:"\u{1F33E}",short:"Kurrajong Downs",what:"Cattle and cropping on the Darling Downs",milestone:3},mountainside:{lon:148.6236,lat:-36.4167,colour:"#8fc3e0",icon:"\u{1F3D4}",short:"Mountainside",what:"Property development in the Snowy Mountains",milestone:4},restaurants:{lon:143.975,lat:-38.542,colour:"#e0765a",icon:"\u{1F37D}",short:"Kevin and Fred's",what:"Three restaurants on the Great Ocean Road",milestone:6},mine:{lon:117.79,lat:-22.69,colour:"#e09a3a",icon:"\u26CF",short:"Pilbara Mine",what:"Iron ore in the Hamersley Range",milestone:7},vineyard:{lon:140.75,lat:-34.17,colour:"#b04a8c",icon:"\u{1F347}",short:"Riverland Vineyard",what:"Wine grapes on the Murray",milestone:8}};if(typeof window<"u"){window.OZ_HUB=!0,window.OZ_DATA&&(window.OZ_DATA.sites=Object.values(tn).map(e=>({id:e.id,name:e.title,state:e.state,anchor_town:e.town,region:e.area,status:"fixed",lon:Ar[e.id].lon,lat:Ar[e.id].lat})));for(let e of Object.keys(Ar)){let t=Ar[e];La[e]={colour:t.colour,icon:t.icon,short:t.short,blurb:t.what}}let i=window.OZ_SETTINGS;i&&(i.startPreset=i.presets.D?"D":i.startPreset,i.defaults.lighting.autoTime=!1)}var Zi=class i{constructor(e,t,n,s,r="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("name"),i.nextNameID=i.nextNameID||0,this.$name.id=`lil-gui-name-${++i.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",a=>a.stopPropagation()),this.domElement.addEventListener("keyup",a=>a.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},Eu=class extends Zi{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function Tu(i){let e,t;return(e=i.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}var pb={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:Tu,toHexString:Tu},Na={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},mb={isPrimitive:!1,match:i=>Array.isArray(i),fromHexString(i,e,t=1){let n=Na.fromHexString(i);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(n&255)/255*t},toHexString([i,e,t],n=1){n=255/n;let s=i*n<<16^e*n<<8^t*n<<0;return Na.toHexString(s)}},gb={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,e,t=1){let n=Na.fromHexString(i);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(n&255)/255*t},toHexString({r:i,g:e,b:t},n=1){n=255/n;let s=i*n<<16^e*n<<8^t*n<<0;return Na.toHexString(s)}},yb=[pb,Na,mb,gb];function xb(i){return yb.find(e=>e.match(i))}var Au=class extends Zi{constructor(e,t,n,s){super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=xb(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{let r=Tu(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},ka=class extends Zi{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}},Ru=class extends Zi{constructor(e,t,n,s,r,a){super(e,t,n,"number"),this._initInput(),this.min(s),this.max(r);let l=a!==void 0;this.step(l?a:this._getImplicitStep(),l),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;let t=()=>{let v=parseFloat(this.$input.value);isNaN(v)||(this._stepExplicit&&(v=this._snap(v)),this.setValue(this._clamp(v)))},n=v=>{let _=parseFloat(this.$input.value);isNaN(_)||(this._snapClampSetValue(_+v),this.$input.value=this.getValue())},s=v=>{v.key==="Enter"&&this.$input.blur(),v.code==="ArrowUp"&&(v.preventDefault(),n(this._step*this._arrowKeyMultiplier(v))),v.code==="ArrowDown"&&(v.preventDefault(),n(this._step*this._arrowKeyMultiplier(v)*-1))},r=v=>{this._inputFocused&&(v.preventDefault(),n(this._step*this._normalizeMouseWheel(v)))},a=!1,l,o,c,h,u,d=5,f=v=>{l=v.clientX,o=c=v.clientY,a=!0,h=this.getValue(),u=0,window.addEventListener("mousemove",p),window.addEventListener("mouseup",y)},p=v=>{if(a){let _=v.clientX-l,b=v.clientY-o;Math.abs(b)>d?(v.preventDefault(),this.$input.blur(),a=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(_)>d&&y()}if(!a){let _=v.clientY-c;u-=_*this._step*this._arrowKeyMultiplier(v),h+u>this._max?u=this._max-h:h+u<this._min&&(u=this._min-h),this._snapClampSetValue(h+u)}c=v.clientY},y=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",y)},g=()=>{this._inputFocused=!0},m=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",f),this.$input.addEventListener("focus",g),this.$input.addEventListener("blur",m)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");let e=(m,v,_,b,A)=>(m-v)/(_-v)*(A-b)+b,t=m=>{let v=this.$slider.getBoundingClientRect(),_=e(m,v.left,v.right,this._min,this._max);this._snapClampSetValue(_)},n=m=>{this._setDraggingStyle(!0),t(m.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=m=>{t(m.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)},a=!1,l,o,c=m=>{m.preventDefault(),this._setDraggingStyle(!0),t(m.touches[0].clientX),a=!1},h=m=>{m.touches.length>1||(this._hasScrollBar?(l=m.touches[0].clientX,o=m.touches[0].clientY,a=!0):c(m),window.addEventListener("touchmove",u,{passive:!1}),window.addEventListener("touchend",d))},u=m=>{if(a){let v=m.touches[0].clientX-l,_=m.touches[0].clientY-o;Math.abs(v)>Math.abs(_)?c(m):(window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d))}else m.preventDefault(),t(m.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d)},f=this._callOnFinishChange.bind(this),p=400,y,g=m=>{if(Math.abs(m.deltaX)<Math.abs(m.deltaY)&&this._hasScrollBar)return;m.preventDefault();let _=this._normalizeMouseWheel(m)*this._step;this._snapClampSetValue(this.getValue()+_),this.$input.value=this.getValue(),clearTimeout(y),y=setTimeout(f,p)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",h,{passive:!1}),this.$slider.addEventListener("wheel",g,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},Cu=class extends Zi{constructor(e,t,n,s){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{let n=document.createElement("option");n.textContent=t,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},Pu=class extends Zi{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},vb=`.lil-gui {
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
}`;function _b(i){let e=document.createElement("style");e.innerHTML=i;let t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}var Ip=!1,lc=class i{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:s,title:r="Controls",closeFolders:a=!1,injectStyles:l=!0,touchStyles:o=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),o&&this.domElement.classList.add("allow-touch-styles"),!Ip&&l&&(_b(vb),Ip=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=a}add(e,t,n,s,r){if(Object(n)===n)return new Cu(this,e,t,n);let a=e[t];switch(typeof a){case"number":return new Ru(this,e,t,n,s,r);case"boolean":return new Eu(this,e,t);case"string":return new Pu(this,e,t);case"function":return new ka(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new Au(this,e,t,n)}addFolder(e){let t=new i({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof ka||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof ka)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");let n=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);let s=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}};var Iu=60;function wb(i){let{nx:e,ny:t}=i,n=e*t,s=i.step*nc,r=i.step*ic,a=new Float32Array(n);for(let l of[!1,!0]){let o=new Int16Array(n).fill(-1),c=new Int16Array(n).fill(-1),h=new Float32Array(n).fill(1e9);for(let d=0;d<n;d++)i.mask[d]>=128!==l&&(h[d]=0,o[d]=d%e,c[d]=d/e|0);let u=(d,f,p,y)=>{if(o[y]<0)return;let g=(d-o[y])*s,m=(f-c[y])*r,v=g*g+m*m;v<h[p]&&(h[p]=v,o[p]=o[y],c[p]=c[y])};for(let d=0;d<t;d++){for(let f=0;f<e;f++){let p=d*e+f;f>0&&u(f,d,p,p-1),d>0&&(u(f,d,p,p-e),f>0&&u(f,d,p,p-e-1),f<e-1&&u(f,d,p,p-e+1))}for(let f=e-2;f>=0;f--)u(f,d,d*e+f,d*e+f+1)}for(let d=t-1;d>=0;d--){for(let f=e-1;f>=0;f--){let p=d*e+f;f<e-1&&u(f,d,p,p+1),d<t-1&&(u(f,d,p,p+e),f<e-1&&u(f,d,p,p+e+1),f>0&&u(f,d,p,p+e-1))}for(let f=1;f<e;f++)u(f,d,d*e+f,d*e+f-1)}for(let d=0;d<n;d++){if(i.mask[d]>=128!==l)continue;let p=Math.max(0,Math.sqrt(h[d])-.5*(s+r)*.5);a[d]=l?-p:p}}return a}var cc=class{constructor(e,t){let n=t.G,s=t.N,r=new Uint8Array(s*4),a=wb(n);for(let h=0;h<s;h++){let u=n.mask[h]>=128,d=u?0:Math.max(1,-n.elev[h]);r[h*4]=Math.round(Math.sqrt(Math.min(d,6e3)/6e3)*255),r[h*4+1]=u?0:n.seaKm[h],r[h*4+2]=n.mask[h];let f=Math.max(-1,Math.min(1,a[h]/Iu));r[h*4+3]=Math.round(127.5+Math.sign(f)*Math.sqrt(Math.abs(f))*127.5)}for(let h=0;h<3;h++){let u=r.slice();for(let d=1;d<n.ny-1;d++)for(let f=1;f<n.nx-1;f++){let p=d*n.nx+f;if(n.mask[p]>=128)continue;let y=0,g=0,m=0;for(let v=-1;v<=1;v++)for(let _=-1;_<=1;_++){let b=p+v*n.nx+_;m+=u[b*4+3],!(n.mask[b]>=128)&&(y+=u[b*4],g++)}r[p*4]=Math.round(y/g),h===0&&a[p]>4&&(r[p*4+3]=Math.round(m/9))}}let l=new zi(r,n.nx,n.ny,on);l.magFilter=yn,l.minFilter=yn,l.wrapS=l.wrapT=Jn,l.needsUpdate=!0;let o=t.bounds;this.uniforms={uDepth:{value:l},uMin:{value:new Me(o.x0,o.z0)},uSize:{value:new Me(o.x1-o.x0,o.z1-o.z0)},uTime:{value:0},uSunDir:{value:new O(0,1,0)},uSunCol:{value:new ge(1,1,1)},uAmb:{value:new ge(.4,.45,.5)},uSpecDir:{value:new O(0,1,0)},uSpecCol:{value:new ge(0,0,0)},uShallow:{value:new ge},uMid:{value:new ge},uDeep:{value:new ge},uReefCol:{value:new ge},uFoamCol:{value:new ge},uFalloff:{value:1800},uCaustic:{value:0},uGlitter:{value:0},uFoamW:{value:10},uWave:{value:.5},uSpeed:{value:1},uShine:{value:.7},uReef:{value:.8},uFoamLines:{value:.6},uWhitecap:{value:.3},uCurrents:{value:.5},uReflect:{value:.6},uReefShim:{value:.5},uShelfLine:{value:.4},uEdgeKm:{value:400},uCam:{value:new O},uFogCol:{value:new ge},uFogNear:{value:1e5},uFogFar:{value:2e5}},this.moonPath=.8,this.material=new fn({uniforms:this.uniforms,vertexShader:`
        varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        uniform sampler2D uDepth; uniform vec2 uMin, uSize; uniform float uTime;
        uniform vec3 uSunDir, uSunCol, uAmb, uSpecDir, uSpecCol, uShallow, uMid, uDeep, uReefCol, uFoamCol, uCam, uFogCol;
        uniform float uFalloff, uCaustic, uGlitter, uFoamW, uWave, uSpeed, uShine, uReef, uFogNear, uFogFar;
        uniform float uFoamLines, uWhitecap, uCurrents, uReflect, uReefShim, uShelfLine, uEdgeKm;
        varying vec3 vW;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
          return mix(mix(h(i),h(i+vec2(1,0)),u.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x), u.y); }
        // fade for a pattern whose phase changes by 'r' radians per pixel (1 = fine, 0 = would alias)
        float aa(float r){ return 1.0 - smoothstep(0.25, 0.8, r); }
        void main(){
          vec2 xz = vW.xz;
          float px = max(length(fwidth(xz)), 1e-3);          // km per pixel
          float tt = uTime * uSpeed;
          float fdw = length(vW - uCam);
          vec2 uv = (xz - uMin) / uSize;
          bool inside = all(greaterThan(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)));
          vec4 t = texture2D(uDepth, clamp(uv, 0.0, 1.0));
          // fade the data out towards the grid edge (noise-warped so the fade has no straight line)
          vec2 e2 = min(uv, 1.0 - uv) * uSize;
          float ew = ((n2(xz * 0.004) - 0.5) * 0.5 + (n2(xz * 0.0113 + 3.7) - 0.5) * 0.35) * uEdgeKm;
          float edgeKm = min(e2.x, e2.y) + ew;
          // never fade within ~100 km of the coast (Sydney / Brisbane are close to the east edge); a narrow fade always applies
          float eNear = inside ? smoothstep(0.0, 40.0, min(e2.x, e2.y)) : 0.0;
          // (except along the north edge, where Torres Strait / PNG shelf would otherwise end in a straight line)
          float keep = (1.0 - smoothstep(80.0, 280.0, t.g * 510.0)) * smoothstep(30.0, 150.0, uv.y * uSize.y + ew * 0.3);
          float ef = eNear * max(smoothstep(0.1 * uEdgeKm, uEdgeKm + 1.0, edgeKm), keep);
          float depthM = mix(6000.0, t.r * t.r * 6000.0, ef);
          float seaKm = mix(600.0, t.g * 510.0, ef);
          float mask = t.b * eNear;
          float sa = t.a * 2.0 - 1.0;
          float shoreD = mix(${Iu}.0, sign(sa) * sa * sa * ${Iu}.0, ef);   // km from the coast (signed)
          float d01 = clamp(depthM / uFalloff, 0.0, 1.0);
          vec3 col = mix(uShallow, uMid, smoothstep(0.0, 0.12, d01));
          col = mix(col, uDeep, smoothstep(0.12, 1.0, d01));
          // faint drawn contour along the shelf break (board-map look)
          float sl = abs(d01 - 0.16) / max(fwidth(d01) * 1.5, 0.012);
          col = mix(col, mix(uShallow, vec3(1.0), 0.25), (1.0 - smoothstep(0.0, 1.0, sl)) * 0.18 * uShelfLine * ef);
          // slow large-scale currents: drifting tonal variation in deep water
          float dd = smoothstep(0.2, 0.9, d01);
          float cn = n2(xz * 0.0025 + vec2(tt * 0.0035, tt * 0.0015)) * 0.65 + n2(xz * 0.0071 - vec2(tt * 0.0022, -tt * 0.003)) * 0.35;
          col = mix(col, uMid, clamp((cn - 0.5) * 0.5, 0.0, 1.0) * uCurrents * dd);
          col *= 1.0 + (cn - 0.5) * 0.14 * uCurrents * dd;
          // Great Barrier Reef: stylised patches on the shallow shelf off Queensland
          float lon = vW.x / ${nc.toFixed(4)} + ${133.35.toFixed(4)};
          float lat = ${(-26.65).toFixed(4)} - vW.z / ${ic.toFixed(4)};
          float zone = smoothstep(142.0, 143.5, lon) * smoothstep(-25.0, -23.5, lat) * (1.0 - smoothstep(-11.5, -10.0, lat));
          zone *= smoothstep(10.0, 30.0, seaKm) * (1.0 - smoothstep(110.0, 220.0, seaKm)) * (1.0 - smoothstep(90.0, 260.0, depthM));
          float rp = n2(xz * 0.06) * 0.65 + n2(xz * 0.21) * 0.35;
          float rfw = fwidth(rp);
          float reefM = zone * smoothstep(0.52, 0.62, rp) * uReef;
          col = mix(col, uReefCol, reefM);
          // ---- waves: 6 travelling directional swells, each faded by its own pixel footprint ----
          float wa = uWave;
          float warp = n2(xz * 0.012) * 5.0 + n2(xz * 0.05) * 1.6;
          float warp2 = n2(xz * 0.031 + 7.3) * 4.0;
          float grp = n2(xz * 0.022 + vec2(tt * 0.012, -tt * 0.008));     // wave groups: octaves swell and fade in patches
          vec2 grad = vec2(0.0); float hgt = 0.0, hw = 0.0, lost = 0.0;
          vec2 dirs[6]; dirs[0] = vec2(0.8, 0.6); dirs[1] = vec2(0.6, 0.8); dirs[2] = vec2(0.96, -0.28); dirs[3] = vec2(-0.5, 0.866); dirs[4] = vec2(0.28, 0.96); dirs[5] = vec2(0.94, 0.34);
          float fr[6]; fr[0] = 0.06; fr[1] = 0.14; fr[2] = 0.36; fr[3] = 0.85; fr[4] = 1.8; fr[5] = 3.6;
          float st[6]; st[0] = 0.028; st[1] = 0.055; st[2] = 0.11; st[3] = 0.12; st[4] = 0.11; st[5] = 0.09;
          for (int i = 0; i < 6; i++) {
            float w = aa(fr[i] * px);
            float s = st[i] * wa;
            lost += (1.0 - w) * s * s * 0.5;
            if (w <= 0.0) continue;
            bool odd = mod(float(i), 2.0) > 0.5;
            float ph = dot(dirs[i], xz) * fr[i] + tt * 1.1 * sqrt(fr[i]) + (odd ? warp2 * (1.0 + float(i) * 0.3) : warp * (1.0 + float(i) * 0.15));
            float gm = i >= 2 ? (odd ? mix(1.35, 0.45, grp) : mix(0.45, 1.35, grp)) : 1.0;
            if (i >= 2 && i <= 4) {   // short-crested: warp + amplitude noise at the octave's own scale breaks up straight crests
              float wn = n2(xz * fr[i] * 0.16 + float(i) * 13.1 + vec2(tt * 0.03, 0.0));
              ph += wn * 4.0; gm *= 0.65 + 0.7 * wn;
            }
            grad += dirs[i] * cos(ph) * s * w * gm;
            if (i >= 1 && i <= 3) { hgt += sin(ph) * w; hw += w; }
          }
          hgt = hw > 0.0 ? hgt / 3.0 : 0.0;
          float hf = max(fwidth(hgt), 0.02);
          vec3 N = normalize(vec3(-grad.x, 1.0, -grad.y));
          vec3 V = normalize(uCam - vW);
          vec3 L = normalize(uSunDir);
          float diff = max(dot(N, L), 0.0);
          col *= uAmb + uSunCol * (0.35 + 0.45 * diff);
          col *= 1.0 + hgt * 0.06 * wa;                       // gentle light crests / darker troughs
          // ---- sky reflection with Fresnel (zenith from the hemisphere light, horizon from the fog / sunset haze) ----
          float NV = max(dot(N, V), 0.0);
          float fres = 0.04 + 0.96 * pow(1.0 - NV, 4.0);
          vec3 sky = mix(uAmb * 1.5, uFogCol, smoothstep(0.0, 0.7, 1.0 - NV));
          col = mix(col, sky, clamp(fres * uReflect, 0.0, 0.6));
          // ---- sun / moon path: normalised Blinn-Phong, roughness grows with the octaves we could not draw ----
          vec3 Ls = normalize(uSpecDir);
          vec3 H = normalize(Ls + V);
          float var = 0.0016 + lost + px * px * 0.00002 + 0.006 * smoothstep(150.0, 900.0, fdw);   // softer sheen at mid zoom
          float ex = clamp(1.0 / var - 2.0, 6.0, 1100.0);
          float NH = max(dot(N, H), 0.0);
          float spec = pow(NH, ex) * (ex + 8.0) / 25.0;
          float Fs = 0.02 + 0.98 * pow(1.0 - max(dot(H, V), 0.0), 5.0);
          spec *= (0.15 + 2.5 * Fs) * step(0.0, Ls.y);
          if (uGlitter > 0.0 && spec > 0.003) {
            // twinkling glints inside the path: two crossing drifting noise layers; fine layer close up, coarse at mid zoom
            float gA = aa(2.6 * px * 3.0), gB = aa(0.4 * px * 3.0);
            float sA = n2(xz * 2.6 + vec2(tt * 0.9, tt * 0.4)) * n2(xz * 4.1 - vec2(tt * 0.5, -tt * 0.8));
            float sB = n2(xz * 0.4 + vec2(tt * 0.12, -tt * 0.05)) * n2(xz * 0.63 - vec2(-tt * 0.07, tt * 0.1));
            float g = mix(1.0, 0.3 + 3.2 * smoothstep(0.2, 0.6, sA), gA * 0.8) * mix(1.0, 0.55 + 1.6 * smoothstep(0.2, 0.55, sB), gB * 0.6);
            spec *= mix(1.0, g, min(uGlitter, 1.0)) * (1.0 + max(uGlitter - 1.0, 0.0) * 0.5);
          }
          spec *= uShine * (1.0 - 0.6 * smoothstep(2000.0, 6500.0, fdw));
          col += uSpecCol * vec3(1.0, 0.95, 0.86) * (spec / (1.0 + spec * 0.9)) * 0.34;   // soft shoulder: no clipped white
          // soft warm halo hugging a low sun's path (sunset haze on the water)
          float glow = pow(max(dot(reflect(-V, N), Ls), 0.0), 40.0) * (1.0 - smoothstep(0.1, 0.35, Ls.y));
          col += uSpecCol * vec3(1.0, 0.8, 0.55) * glow * 0.12 * uReflect;
          // ---- caustics: soft shifting light web in the shallows, sunlit only ----
          if (uCaustic > 0.0) {
            vec2 cp = xz * 0.9;
            float ca = sin(cp.x * 1.3 + sin(cp.y * 1.1 + tt * 0.9) * 1.4 + tt * 0.6), cb = sin(cp.y * 1.45 + sin(cp.x * 0.95 - tt * 0.7) * 1.3 - tt * 0.5);
            float cs = pow(1.0 - abs(ca * cb), 5.0) * (1.0 - smoothstep(10.0, 90.0, depthM)) * aa(px * 2.4);
            col += uSunCol * mix(uShallow, vec3(1.0), 0.5) * cs * 0.16 * uCaustic * ef;
          }
          // ---- reef shimmer: rippling light over the coral and a lapping surf rim on the reef edges ----
          if (reefM > 0.001 || zone > 0.001) {
            float shim = 0.5 + 0.5 * sin(tt * 0.9 + rp * 38.0 + xz.x * 0.05);
            col += uSunCol * mix(uReefCol, vec3(1.0), 0.4) * reefM * shim * 0.2 * uReefShim;
            float rim = (smoothstep(0.50, 0.525, rp) - smoothstep(0.535, 0.58, rp)) * zone * uReef;
            rim *= (0.55 + 0.45 * sin(tt * 1.6 - rp * 70.0)) * (1.0 - smoothstep(0.02, 0.06, rfw));
            col = mix(col, uFoamCol * (uAmb + uSunCol * 0.6), rim * 0.35 * uReefShim);
          }
          // ---- offshore whitecaps on the swell crests, mid zoom only ----
          if (uWhitecap > 0.0) {
            float win = smoothstep(120.0, 380.0, fdw) * (1.0 - smoothstep(2200.0, 4200.0, fdw)) * smoothstep(40.0, 120.0, seaKm) * smoothstep(200.0, 800.0, depthM);
            if (win > 0.0) {
              float cap = smoothstep(0.5 - hf, 0.75 + hf, hgt) * smoothstep(0.62, 0.9, n2(xz * 0.06 + vec2(tt * 0.04, -tt * 0.03)));
              col = mix(col, uFoamCol * (uAmb + uSunCol * 0.6), cap * win * 0.16 * uWhitecap);
            }
          }
          // ---- foam: crisp line on the coast, soft surf band, and lines of foam lapping towards the shore ----
          float nz = n2(xz * 0.5 + tt * 0.2);
          float shore = smoothstep(0.18 - uFoamW * 0.008, 0.42, mask + (nz - 0.5) * 0.12);
          float sd = max(shoreD, 0.0);
          float surf = (1.0 - smoothstep(0.0, uFoamW * 0.6, sd)) * smoothstep(0.45, 0.85, n2(xz * 0.25 - tt * 0.15)) * 0.3;
          float lines = 0.0;
          float spacing = max(uFoamW * 0.3, 0.8);
          float ph = sd / spacing + tt * 0.16 + (n2(xz * 0.35) - 0.5) * 0.6;
          float pw = fwidth(ph);
          if (uFoamLines > 0.0 && sd < uFoamW * 1.4) {
            float g = fract(ph + 0.1);
            float wl = 0.05 + pw;
            float band = smoothstep(0.1 - wl, 0.1, g) * (1.0 - smoothstep(0.1, 0.1 + 3.0 * wl, g));
            float env = (1.0 - smoothstep(uFoamW * 0.3, uFoamW * 1.3, sd)) * smoothstep(0.0, 0.25, sd);
            float brk = smoothstep(0.3, 0.7, n2(xz * 0.8 + vec2(tt * 0.1, 0.0)) * 0.7 + n2(xz * 2.2) * 0.3 + env * 0.25);
            lines = band * env * brk * (1.0 - smoothstep(0.25, 0.6, pw)) * 0.4 * uFoamLines;
          }
          float foam = clamp(max(max(shore, surf), lines), 0.0, 1.0) * ef;
          col = mix(col, uFoamCol * (uAmb + uSunCol * 0.6), foam * 0.82);
          col = mix(col, uFogCol, smoothstep(uFogNear, uFogFar, fdw));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});let c=new bs(4e4,34e3,1,1).rotateX(-Math.PI/2);this.mesh=new Tt(c,this.material),this.mesh.receiveShadow=!1,e.add(this.mesh),this._f=new O}apply(e){let t=this.uniforms,n=e.palette,s=e.ocean,r=(a,l)=>s[a]===void 0?l:s[a];t.uShallow.value.set(n.oceanShallow),t.uMid.value.set(n.oceanMid),t.uDeep.value.set(n.oceanDeep),t.uReefCol.value.set(n.reef),t.uFoamCol.value.set(n.foam),t.uFalloff.value=s.depthFalloffM,t.uFoamW.value=s.foamWidthKm,t.uWave.value=s.waveStrength,t.uSpeed.value=s.waveSpeed,t.uCaustic.value=s.caustics||0,t.uGlitter.value=s.glitter||0,t.uShine.value=s.shine,t.uReef.value=s.reefs,t.uFoamLines.value=r("foamLines",.6),t.uWhitecap.value=r("whitecaps",.3),t.uCurrents.value=r("currents",.5),t.uReflect.value=r("reflection",.6),t.uReefShim.value=r("reefShimmer",.5),t.uShelfLine.value=r("shelfLine",.4),t.uEdgeKm.value=Math.max(1,r("edgeFadeKm",400)),this.moonPath=r("moonPath",.8)}update(e,t,n){let s=this.uniforms,r=e.day,a=1-je.smoothstep(r,0,.06);if(a<=0)s.uSpecDir.value.copy(e.dir),s.uSpecCol.value.copy(s.uSunCol.value).multiplyScalar(je.smoothstep(e.dir.y,-.02,.05)*1.6);else{let l=this._f.copy(n).sub(t);l.y=0,l.lengthSq()<1e-6&&l.set(0,0,-1),l.normalize();let o=.35,c=Math.cos(o),h=Math.sin(o),u=je.degToRad(14),d=l.x*c-l.z*h,f=l.x*h+l.z*c;s.uSpecDir.value.set(d*Math.cos(u),Math.sin(u),f*Math.cos(u)),s.uSpecCol.value.setRGB(.55,.65,.92).multiplyScalar(.45*this.moonPath*a)}}};function Rn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new Rt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}o.setIndex(u)}for(let h in r){let u=Dp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let p=Dp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}return o}function Dp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new rt(a,t,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=o/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let y=h.getComponent(d,p);l.setComponent(d+u,p,y)}}else a.set(h.array,o);o+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var Pi={value:new O},ji={value:0};function Ji(i,e,{tint:t=!1,windows:n=null}={}){return i.onBeforeCompile=s=>{s.uniforms.uCamPos=Pi,s.uniforms.uFade=e;let r=s.vertexShader;if(r=r.replace("#include <common>",`#include <common>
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
        vWNrm = normalize(mat3(modelMatrix * instanceMatrix) * normal);`),s.uniforms.uNight=ji,s.uniforms.uGlow=n.glow;let a=s.fragmentShader;a=a.replace("#include <common>",`#include <common>
        uniform float uNight; uniform float uGlow; varying vec3 vWPos; varying vec3 vWNrm;
        float _h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`),a=a.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          float side = 1.0 - smoothstep(0.3, 0.6, abs(vWNrm.y));
          vec2 g = vec2((vWPos.x + vWPos.z) / 0.22, vWPos.y / 0.3);
          vec2 f = fract(g);
          float win = step(0.25, f.x) * step(0.35, f.y) * step(0.45, _h(floor(g)));
          totalEmissiveRadiance += vec3(1.0, 0.66, 0.3) * win * side * uNight * uGlow * 1.3;
        }`),s.fragmentShader=a}s.vertexShader=r},i}function Qi(i){let e=new ni({depthPacking:Ki});return e.onBeforeCompile=t=>{t.uniforms.uCamPos=Pi,t.uniforms.uFade=i,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uCamPos; uniform vec2 uFade;`).replace("#include <begin_vertex>",`
        vec4 _io = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float _f = 1.0 - smoothstep(uFade.x, uFade.y, distance(_io.xyz, uCamPos));
        vec3 transformed = position * _f;`)},e}function Ds(i,e,t,n,s,r,a=600){let l=new Map;for(let y of s){let g=Math.floor(y.x/a)+","+Math.floor(y.z/a);l.has(g)||l.set(g,[]),l.get(g).push(y)}let o=new Et,c=new jt,h=new O,u=new O,d=new O(0,1,0),f=new ge,p=[];for(let[,y]of l){let g=new Si(e,t,y.length),m=0,v=0;y.forEach((_,b)=>{c.setFromAxisAngle(d,_.rot||0),h.set(_.sx,_.sy,_.sz),u.set(_.x,_.y,_.z),o.compose(u,c,h),g.setMatrixAt(b,o),f.copy(_.color),g.setColorAt(b,f),m+=_.x,v+=_.z}),g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.castShadow=!0,g.receiveShadow=!0,g.customDepthMaterial=n,g.userData.center=new O(m/y.length,0,v/y.length),g.userData.radius=g.boundingSphere.radius,i.add(g),p.push(g)}return{meshes:p,update(y){for(let g of p){let m=g.userData.center.distanceTo(y)-g.userData.radius;g.visible=m<r.value.y}},dispose(){for(let y of p)i.remove(y),y.dispose()}}}var Fa=new ge;function z(i,e){i=i.index?i.toNonIndexed():i;for(let r of Object.keys(i.attributes))r!=="position"&&r!=="normal"&&i.deleteAttribute(r);i.attributes.normal||i.computeVertexNormals();let t=i.attributes.position,n=t.count,s=new Float32Array(n*3);for(let r=0;r<n;r+=3){if(typeof e=="function"){let a=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,l=(t.getY(r)+t.getY(r+1)+t.getY(r+2))/3,o=(t.getZ(r)+t.getZ(r+1)+t.getZ(r+2))/3;Fa.set(e(a,l,o))}else Fa.set(e);for(let a=r;a<r+3&&a<n;a++)s[a*3]=Fa.r,s[a*3+1]=Fa.g,s[a*3+2]=Fa.b}return i.setAttribute("color",new rt(s,3)),i}var Ve=i=>Rn(i.filter(Boolean)),vt=(i,e,t,n=0,s=0,r=0,a=1)=>new Gt(i,e,t,1,a,1).translate(n,s+e/2,r),vn=(i,e,t,n,s=0,r=0,a=0)=>new ot(i,e,t,n).translate(s,r+t/2,a);var Up=(i,e)=>new Ei(i.map(([t,n])=>new Me(t,n)),e),Lp=["#a9b6ba","#cfd2cc","#b9a68c","#8797a0","#ddd8ca","#a3a9a6","#c2b49a"];function Sb(i){let e=new Qt(1,56,14,0,Math.PI*2,0,Math.PI/2),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s),a=t.getY(s),l=t.getZ(s),o=Math.atan2(l,r),c=1-.07*Math.pow(Math.abs(Math.sin(o*17+Math.sin(o*3)*.8)),4)*(1-a*.7);t.setXYZ(s,Math.sign(r)*Math.pow(Math.abs(r),.45)*1.8*i*c,Math.pow(Math.max(0,a),.22)*.348*i*2.6*(1-.12*r)*(1+.04*Math.sin(r*11+l*5))-.05*i,Math.sign(l)*Math.pow(Math.abs(l),.5)*.95*i*c)}let n=.348*i*2.6;return z(e,(s,r)=>r>n*.82?"#b8552e":r<n*.12?"#a9472a":"#c4542a")}function Eb(i){let e=dt(7),t=[];for(let n=0;n<11;n++){let s=.45+e()*.6,r=new Qt(1,14,8,0,Math.PI*2,0,Math.PI/2).scale(s*i*.8,s*i*(1+e()*.8),s*i*.7).translate((e()-.5)*2.5*i,-.05,(e()-.5)*2.1*i);t.push(z(r,n%3?"#b44a28":"#a8452a"))}return Ve(t)}function Tb(i){let e=[z(vt(2.4,.15,1.3,.4,-.08,.2),"#c9b08a")];return[[0,1],[.55,.85],[1.05,.7],[-.3,.6],[.3,.5]].forEach(([t,n],s)=>{let r=new Qt(1,10,6,0,Math.PI,0,Math.PI/2).scale(.45*n,1.1*n,.35*n).rotateX(0).rotateZ(-.35).rotateY(Math.PI/2).translate(t*.9,.07,s>2?.5:0);e.push(z(r,"#f4f1ea"))}),Ve(e).scale(i,i,i)}function Ab(i){let e=new ti(1.4,.09,4,18,Math.PI).scale(1,.55,1),t=[z(e,"#7f868e"),z(vt(3.4,.08,.35,0,.31),"#7f868e")];return[-1.6,1.6].forEach(n=>t.push(z(vt(.25,.7,.45,n,0),"#cdbb98"))),Ve(t).rotateY(Math.PI/2-.35).scale(i,i,i)}function Rb(){let i=dt(11),e=[];for(let t=0;t<8;t++){let n=.9+i()*.8;e.push(z(new ot(.18+i()*.1,.32,n,6).translate(t*.9-3.2+i()*.3,n/2-.4,1+i()*.8),(s,r)=>r>n*.45?"#e0c28a":"#c9a06a"))}return Ve(e).rotateY(.5)}function Cb(){return Ve([z(vt(2,.12,1.5,0,-.06),"#9fae78"),z(vt(1.5,.2,1,0,0),"#e6dcc6"),z(vt(1.1,.06,.7,0,.2),"#7f9a55"),z(vt(.5,.05,.5,0,0,.9),"#a0583a"),z(new mt(.14,1.2,4).translate(0,.8,0),"#c9ccce"),z(vt(.34,.2,.02,.17,1.15,0),"#23406b"),z(vt(.12,.2,.025,.06,1.15,0),"#a8323a")])}function Pb(){let i=new Wi;i.moveTo(0,0),i.lineTo(.95,0),i.quadraticCurveTo(1.05,.4,.85,.72),i.quadraticCurveTo(.65,.92,.5,.72),i.quadraticCurveTo(.62,.66,.62,.45),i.quadraticCurveTo(.55,.15,.1,.08),i.lineTo(0,.05);let e=new _s(i,{depth:3,steps:14,bevelEnabled:!1,curveSegments:4}).translate(-.5,-.04,-1.5),t=new Qt(1,12,6,0,Math.PI*2,0,Math.PI/2).scale(1.6,.75,2).translate(1.3,-.05,0);return Ve([z(e,(n,s,r)=>{let a=Math.floor((r+1.5)/.22)%3;return s<.06?"#9a8a72":a===0?"#b5764a":a===1?"#cfb08a":"#8f8578"}),z(t,"#a8957c")]).rotateY(.3)}function Ib(){let i=dt(23),e=[],t=[[1,0],[.99,.25],[.93,.55],[.8,.85],[.58,1.08],[.3,1.22],[0,1.26]];for(let n=0;n<15;n++){let s=.45+i()*.5,r=i()*6.283,a=Math.sqrt(i())*2.6,l=Up(t,9).scale(s,s*(1.1+i()*.5),s).translate(Math.cos(r)*a,-.06,Math.sin(r)*a*.8),o=s*1.4;e.push(z(l,(c,h)=>Math.floor(h/o*7)%2?"#5d5248":"#c8743a"))}return Ve(e)}function Db(){let i=[[0,.03],[.32,.03]],e=5;for(let s=0;s<e;s++){let r=.32+s*.13,a=.03+(s+1)*.06;i.push([r,a],[r+.13,a])}i.push([1.3,-.05]);let t=Up(i,18).scale(1.6,1,1),n=[z(t,(s,r,a)=>{let l=Math.hypot(s/1.6,a);return l<.33?"#5f5a52":l>.98?"#a5865e":Math.floor((l-.32)/.13)%2?"#b88552":"#cfa874"})];return[[.5,.2],[-.7,.33],[.2,-.75]].forEach(([s,r],a)=>n.push(z(vt(.09,.06,.06,s,.09+a*.07,r),"#e0b030"))),n.push(z(vt(.06,.45,.06,2,0),"#6f6a64"),z(vt(.3,.2,.2,1.85,0),"#c9c2b4")),Ve(n)}function Lb(){let i=[];for(let e=0;e<4;e++)i.push(z(new mt(.32,.38,4).rotateY(Math.PI/4).scale(1,1,4).translate(e*.75-1.1,.14,.4),e%2?"#9a4426":"#b0552e"));i.push(z(vt(3.4,.05,.12,0,.12,-.35),"#d9c9a0"));for(let e of[-.8,.8])i.push(z(vt(.14,.7,.14,e,0,-.9),"#c9a65b"),z(vt(.12,.08,1,e,.65,-1.2),"#c9a65b"));return i.push(z(vt(1,.25,.5,2.2,0,.6),"#c9c2b4")),Ve(i)}function kb(){return Ve([z(vt(2.6,.25,.5,0,-.08),"#7a1f2a"),z(vt(2.6,.06,.5,0,.17),"#8a8f96"),z(vt(.35,.35,.42,-1,.2),"#f2eee4"),z(vt(.08,.2,.08,-1.05,.55),"#2a2a2a"),...[-.4,.2,.8].map(i=>z(vt(.4,.08,.36,i,.2),"#b0552e"))])}function Nb(){let i=[];for(let e=0;e<7;e++){let t=-.6+e*.2;i.push(z(vt(.32,.75,.16,0,-.2).rotateY(-t).translate(Math.sin(t)*1.2,0,Math.cos(t)*1.2-1.2),"#cfcac0"))}i.push(z(new ot(1.15,1.15,.7,14,1,!1,Math.PI*.62,Math.PI*.76).translate(0,0,-1.35),"#3f8f9a"));for(let e of[-.25,0,.25])i.push(z(new ot(.035,.035,1,5).rotateX(1.2).translate(e,.12,.45),"#8a8f96"));return i.push(z(vt(1,.28,.4,0,-.05,.95),"#d9d2c4"),z(vt(1,.06,.4,0,.23,.95),"#8a5a3a")),Ve(i)}function kp(i="#23406b"){return Ve([z(new Vi(.35,0).scale(1,.6,1).translate(0,.05,0),"#8e877c"),z(new Vi(.2,0).translate(.05,.32,0),"#a39b8e"),z(vn(.035,.035,1.6,5,0,.3),"#e8e0cc"),z(vt(.6,.36,.03,.3,1.52),i),z(vt(.2,.14,.035,.12,1.72),"#e8e0cc")])}function Fb(){let i=dt(31),e=[],t=["#2f5a2a","#3f6f30","#4f7a35","#365f2c"];for(let n=0;n<12;n++){let s=i()*6.283,r=Math.sqrt(i())*1.8,a=Math.cos(s)*r,l=Math.sin(s)*r,o=.9+i()*.9;e.push(z(vn(.05,.08,o*.65,5,a,0),"#6a5238")),e.push(z(new zt(.45+i()*.25,0).scale(1.2,.75,1.2).translate(a,o*.8,l),t[n%4])),e.push(z(new zt(.3,0).translate(a+.25,o*.68,l+.1),t[(n+1)%4]))}return e.push(z(vt(.5,.06,.12,2,0,.8),"#5a6a3a"),z(vt(.18,.05,.08,2.32,0,.8),"#5a6a3a")),Ve(e)}function Ub(){let e=new ti(.7,.2,7,12,2.1).rotateZ(-Math.PI/2-1.05).translate(0,.95,0);return Ve([z(vt(1.4,.18,.6,0,-.05),"#c9b08a"),z(e,"#e8c440"),z(new mt(.07,.2,5).rotateZ(-1).translate(.62,.64,0),"#5a4228"),z(new mt(.07,.2,5).rotateZ(1).translate(-.62,.64,0),"#5a4228")])}function Bb(){return Ve([z(vn(.12,.19,1,10,0,-.05),"#f4f1ea"),z(vn(.17,.17,.04,10,0,.95),"#3a3a3a"),z(vn(.1,.1,.14,8,0,.99),"#f2d27a"),z(new Qt(.11,8,4,0,Math.PI*2,0,Math.PI/2).translate(0,1.13,0),"#a03a2a"),z(vt(.45,.2,.3,.45,-.05,.1),"#f4f1ea"),z(new mt(.34,.16,4).rotateY(Math.PI/4).scale(1,1,.7).translate(.45,.23,.1),"#a03a2a")])}function Np(i){let e=dt(i?41:43),t=[];t.push(z(vn(2.3,2.5,.06,16,0,-.03),"#8fd6c4")),t.push(z(vn(1,1.3,.12,9,.5,-.03,.3),"#e8d9b0"));let n=["#e07a8a","#e0a050","#c8a0d0","#d86a5a","#f0c070","#8fc8b0"],s=i?16:9;for(let r=0;r<s;r++){let a=e()*6.283,l=.6+e()*1.4,o=Math.cos(a)*l,c=Math.sin(a)*l,h=n[r%n.length],u=r%3;if(u===0)for(let d=0;d<3;d++)t.push(z(new mt(.06,.45+e()*.3,5).rotateZ((e()-.5)*.8).rotateX((e()-.5)*.8).translate(o+(e()-.5)*.2,.2,c+(e()-.5)*.2),h));else u===1?t.push(z(new Qt(.22+e()*.12,8,4,0,Math.PI*2,0,Math.PI/2).translate(o,0,c),h)):t.push(z(new ot(.28,.28,.03,9).rotateX(Math.PI/2).rotateY(e()*3).translate(o,.28,c),h))}return Ve(t)}function Ob(){let i=[z(vt(2.2,.35,1.2,0,-.1,.4),"#9a7a56")];return[[-.5,.75],[0,.95],[.5,.8]].forEach(([e,t])=>{i.push(z(new ot(.1,.2,t,6).translate(e,.25+t/2,-.25),(n,s)=>s>.25+t*.7?"#d8b07a":"#c9a070"))}),Ve(i)}function Gb(i,{n:e=9,h:t=7,r:n=3.2,extras:s=""}={}){let r=dt(i),a=[];a.push(z(vn(n*1.3,n*1.45,.45,6,0,-.3),"#b9a07a")),a.push(z(vn(n*1.22,n*1.3,.06,6,0,.15),"#d8ccb0"));let l=[];for(let o=0;o<e;o++){let c=o*2.39996+r()*.4,h=n*.85*Math.sqrt((o+.4)/e),u=Math.cos(c)*h,d=Math.sin(c)*h*.85,f=t*(1-.55*(h/n))*(.65+r()*.35),p=.75+r()*.5;l.push({x:u,z:d,hh:f,w:p})}return l.sort((o,c)=>c.hh-o.hh),l.forEach((o,c)=>{let h=new ge(Lp[Math.floor(r()*Lp.length)]),u=h.clone().multiplyScalar(.72),d=Math.max(2,Math.round(o.hh/.9)),f=.2,p=vt(o.w,o.hh,o.w*(.75+r()*.4),0,f,0,d).rotateY(r()*.5).translate(o.x,0,o.z);a.push(z(p,(m,v)=>Math.floor((v-f)/o.hh*d)%2?u.getHex():h.getHex()));let y=f+o.hh,g=r();c===0&&s!=="melbourne"?a.push(z(vn(.03,.05,o.hh*.22,4,o.x,y,o.z),"#d9d2c4")):g<.3?a.push(z(new mt(o.w*.68,o.w*.7,4).rotateY(Math.PI/4).translate(o.x,y+o.w*.35,o.z),h.clone().multiplyScalar(.85).getHex())):g<.55&&a.push(z(vt(o.w*.6,o.hh*.12,o.w*.6,o.x,y,o.z),h.getHex())),s==="melbourne"&&c===0&&a.push(z(vt(o.w*1.01,o.hh*.1,o.w*.8,o.x,y-o.hh*.1,o.z),"#d9b55a"))}),s==="sydney"&&(a.push(z(vn(.16,.2,t*1.25,6,-n*.25,.2,n*.1),"#d9d2c4")),a.push(z(vn(.55,.45,.6,8,-n*.25,.2+t*1,n*.1),"#d9b55a")),[[0,1],[.55,.85],[1.05,.7],[-.4,.6]].forEach(([o,c])=>a.push(z(new Qt(1,8,5,0,Math.PI,0,Math.PI/2).scale(.7*c,1.7*c,.55*c).rotateZ(-.35).rotateY(Math.PI/2).translate(o*1.1+n*.25,.2,-n*1.02),"#f4f1ea")))),s==="melbourne"&&a.push(z(new mt(.4,2.6,6).translate(n*.55,1.5,n*.75),"#e8e0cc")),s==="canberra"&&a.push(z(vn(.12,.25,t*1.1,6,n*.5,.2,-n*.3),"#e8e0cc"),z(vn(.45,.35,.5,8,n*.5,.2+t*.75,-n*.3),"#cfcac0")),Ve(a)}function zb(i,{stone:e="#8e877c",snow:t=!1,n=4}={}){let s=dt(i),r=[],a=new ge(e);for(let l=0;l<n;l++){let o=l===Math.floor(n/2)?1:.55+s()*.35,c=3.2*o*(.9+s()*.2),h=7*o,u=new mt(c,h,5,2).translate(0,h/2,0),d=u.attributes.position;for(let y=0;y<d.count;y++){let g=d.getY(y);if(g>.05&&g<h*.95){let m=1+(s()-.5)*.3;d.setX(y,d.getX(y)*m),d.setZ(y,d.getZ(y)*m)}}u.rotateY(s()*6.28).translate((l-(n-1)/2)*3.6+(s()-.5)*1.2,-h*.08,(s()-.5)*2.5);let f=a.clone().multiplyScalar(.85+s()*.25),p=f.clone().multiplyScalar(.8);r.push(z(u,(y,g)=>t&&g>h*.62?"#f4f1ea":g<h*.3?p.getHex():f.getHex()))}return Ve(r)}var Hb=[["Atherton Tableland",145.55,-17.4,70,"#7d7f6a",!1,3],["Central Highlands",147.9,-21.6,70,"#8a7f6c",!1,3],["New England",151.7,-30.4,80,"#848275",!1,4],["Barrington Tops",151.4,-32,30,"#848275",!1,3],["Snowy Mountains",148.3,-36.3,75,"#8e877c",!0,5],["Victorian Alps",146.8,-37.1,15,"#8e877c",!0,4],["Flinders Ranges",138.7,-31.3,75,"#9a6a4a",!1,4],["MacDonnell Ranges",132.9,-23.65,0,"#a0583a",!1,5],["Hamersley Range",118.2,-22.4,15,"#9a4a32",!1,4],["Tasmanian Highlands",146.1,-41.9,60,"#8e877c",!0,4]],Fp=je.smoothstep,Du=160,Ua=class{constructor(e,t){this.scene=e,this.T=t,this.group=new Bt,e.add(this.group),this.iconData=new Float32Array(Du*2*4),this.iconTex=new zi(this.iconData,Du*2,1,on,An),this.iconTex.magFilter=this.iconTex.minFilter=an,this.iconTex.needsUpdate=!0,this.uIcon={value:this.iconTex};let n=s=>{s.uniforms.uIconTex=this.uIcon,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
          attribute float aIcon; uniform highp sampler2D uIconTex;
          vec3 _icRot(vec3 v, vec2 cs) { return vec3(cs.x * v.x + cs.y * v.z, v.y, -cs.y * v.x + cs.x * v.z); }
          vec4 _icA() { return texelFetch(uIconTex, ivec2(int(aIcon) * 2, 0), 0); }
          vec4 _icB() { return texelFetch(uIconTex, ivec2(int(aIcon) * 2 + 1, 0), 0); }`).replace("#include <beginnormal_vertex>",`vec3 objectNormal = _icRot(normal, _icB().xy);
          #ifdef USE_TANGENT
            vec3 objectTangent = vec3(tangent.xyz);
          #endif`).replace("#include <begin_vertex>","vec4 _ic = _icA(); vec3 transformed = _icRot(position * _ic.w, _icB().xy) + _ic.xyz;")};this.mat=new kt({vertexColors:!0,roughness:.85,metalness:.02,flatShading:!0}),this.mat.onBeforeCompile=n,this.depth=new ni({depthPacking:Ki}),this.depth.onBeforeCompile=n,this.icons=[],this.mesh=null,this.props=null}_land(e,t,n=20){let s=this.T,r=s.G,[a,l]=st(e,t),o=null,c=1e9;for(let h=-n;h<=n;h+=2)for(let u=-n;u<=n;u+=2){let d=s.indexAt(a+u,l+h);if(d<0||r.mask[d]<210)continue;let f=u*u+h*h;f<c&&(c=f,o=[a+u,l+h])}return o||[a,l]}_high(e,t,n){let s=this.T,r=s.G,[a,l]=st(e,t),o=[a,l],c=-1e9;for(let h=-n;h<=n;h+=3)for(let u=-n;u<=n;u+=3){if(u*u+h*h>n*n)continue;let d=s.indexAt(a+u,l+h);d<0||r.mask[d]<220||r.elev[d]>c&&(c=r.elev[d],o=[a+u,l+h])}return o}rebuild(e){this.mesh&&(this.group.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh=null),this.icons=[];let t=e.landmarks,n=this.T,s=e.cities.heroSkyline||{},r=e.rocks,a=[],l=[],o=(v,_,b,A)=>{let M=a.indexOf(v);M<0&&(a.push(v),M=a.length-1);let I=A.y!==void 0?A.y:n.heightAt(_,b)-(A.sink||.05);l.push({gi:M,pos:new O(_,I,b),rot:A.rot||0,k:A.k||1e9,max:A.max||1,appear:A.appear||null,vanish:A.vanish||null,kind:A.kind||"landmark",near:A.near??1})},c=(v,_)=>st(v,_),h=t.farFadeKm||2600,u=[h*.8,h*1.1],d=[h*.3,h*.45],f=t.uluruScale;{let[v,_]=c(131.0369,-25.3444);o(Sb(f),v,_,{rot:.25,sink:.05,k:420,max:14})}{let[v,_]=c(130.73,-25.3);o(Eb(f),v,_,{sink:.05,k:600,max:4,vanish:[1500,2300]})}if(t.showOperaHouse){let v=e.cities.scale*1.3*1.8,_=Ve([Tb(v),Ab(e.cities.scale*1.2*1.8).translate(-5.2,.15,-1.8)]),b=this._land(151.262,-33.832,6);o(_,b[0],b[1],{sink:.05,k:160,max:3,vanish:[650,950]})}if(t.showTwelveApostles){let[v,_]=c(143.105,-38.665);o(Rb(),v,_,{y:0,near:1.6,k:240,max:6,vanish:u})}if(t.showNewLandmarks){let v;v=this._land(149.1245,-35.3081),o(Cb(),v[0],v[1],{rot:.7,near:2.6,k:260,max:6,vanish:u}),v=this._land(118.897,-32.444),o(Pb(),v[0],v[1],{near:2.4,k:260,max:8,vanish:u}),v=this._land(128.4,-17.48),o(Ib(),v[0],v[1],{near:2.4,k:350,max:9}),v=this._land(121.505,-30.777),o(Db(),v[0],v[1],{rot:.6,near:3.6,k:300,max:5,vanish:u}),v=this._land(118.5753,-20.3106,10),o(Lb(),v[0],v[1],{rot:.1,near:2.2,k:240,max:5,vanish:[h*.6,h*.85]});{let[_,b]=c(118.6,-20.22);o(kb(),_,b,{y:.02,rot:.1,near:2.2,k:240,max:5,vanish:[h*.6,h*.85]})}v=this._land(148.29,-35.61),o(Nb(),v[0],v[1],{rot:-.4,sink:.2,near:4,k:180,max:2.5,vanish:d});for(let[_,b,A]of[[148.2633,-36.4559,"#23406b"],[145.951,-41.684,"#1f5a3a"]]){let[M,I]=c(_,b),C=null;for(let w of this.props?.peakItems||[])Math.hypot(w.x-M,w.z-I)<Math.max(8,w.sx*.9)&&(!C||w.y+w.sy>C.y+C.sy)&&(C=w);C?o(kp(A),C.x,C.z,{y:C.y+C.sy*.97,near:2.8,k:160,max:3,vanish:d}):o(kp(A),M,I,{near:2.8,k:160,max:3,vanish:d})}v=this._land(145.42,-16.17),o(Fb(),v[0],v[1],{near:3,k:200,max:4,vanish:[h*.45,h*.65]}),v=this._land(153.11,-30.3,8),o(Ub(),v[0],v[1],{rot:.4,near:3,k:120,max:3,vanish:d}),v=this._land(153.57,-28.64,14),o(Bb(),v[0],v[1],{near:3,k:120,max:3,vanish:d}),v=this._land(150.31,-33.73),o(Ob(),v[0],v[1],{rot:.2,near:3,k:120,max:2.5,vanish:d})}if(t.showReef){{let[_,b]=c(146.1,-16.7);o(Np(!0),_,b,{y:.05,near:2.5,k:220,max:10})}let v=Np(!1);for(let[_,b]of[[149.3,-19.75],[151.9,-23.45],[145.6,-14.9]]){let[A,M]=c(_,b);o(v,A,M,{y:.05,rot:_,near:2.2,k:220,max:6,vanish:u})}}let p={canyons:t.showCanyons!==!1,outback:t.showOutbackLandmarks!==!1,big:t.showBigThings!==!1,coast:t.showCoastLandmarks!==!1};for(let[v,_,b,A,M]of Bp(h)){if(!p[M])continue;let I=A.y!==void 0?st(_,b):this._land(_,b,12);o(v(),I[0],I[1],A)}if(t.showRockClusters!==!1){let v=Math.round(t.rockClusters??hc.length),_=t.rockClusterSize??1;[...hc.filter(A=>A[3]===1),...hc.filter(A=>A[3]!==1)].slice(0,v).forEach(([A,M,I,C],w)=>{let x=this._land(A,M,12);o(Op(I,w+1),x[0],x[1],{near:(C===1?3.4:3)*_,k:380,max:C===1?7:6,vanish:C===1?null:[h*1.5,h*2.1]})})}if(s.enabled){let v=e.cities,_=v.fadeStartKm,b=v.fadeEndKm,A=[_*.85,_+(b-_)*.6],M=[["Sydney",1,{n:11,h:7.5,extras:"sydney"},1],["Melbourne",2,{n:10,h:7,extras:"melbourne"},1],["Brisbane",3,{n:8,h:6.2},.92],["Perth",4,{n:7,h:5.5},.8],["Adelaide",5,{n:6,h:4.2},.72]];s.capitals&&M.push(["Darwin",6,{n:4,h:3.2,r:2.4},.6],["Hobart",7,{n:4,h:3,r:2.4},.6],["Canberra",8,{n:4,h:3,r:2.6,extras:"canberra"},.62]);for(let[I,C,w,x]of M){let T=(n.G.places||[]).find(U=>U.name===I);if(!T)continue;let R=this._land(T.lon,T.lat,10),L=x<.7;o(Gb(C,w),R[0],R[1],{kind:"skyline",sink:.05,near:x,k:230,max:30,appear:A,vanish:L?[h*1.3,h*1.7]:null})}}r.rangeIcons&&Hb.forEach(([,v,_,b,A,M,I],C)=>{let[w,x]=this._high(v,_,45);o(zb(100+C,{stone:A,snow:M,n:I}),w,x,{kind:"range",rot:b*Math.PI/180,sink:.3,k:450,max:12,appear:[700,1300]})}),l.length=Math.min(l.length,Du);let y=l.map((v,_)=>{let b=a[v.gi].clone(),A=b.attributes.position.count;return b.setAttribute("aIcon",new rt(new Float32Array(A).fill(_),1)),b}),g=Rn(y);for(let v of y)v.dispose();for(let v of a)v.dispose();let m=new Tt(g,this.mat);m.customDepthMaterial=this.depth,m.castShadow=!0,m.receiveShadow=!0,m.frustumCulled=!1,m.name="hero-ornaments",this.group.add(m),this.mesh=m,this.icons=l,this.S=e,this.tris=g.attributes.position.count/3,this.iconData.fill(0),this.iconTex.needsUpdate=!0,this._lastDist=-1}update(e){if(!this.mesh||Math.abs(e-this._lastDist)<.01)return;this._lastDist=e;let t=this.S,n=t.landmarks,s=t.cities.heroSkyline||{},r=t.rocks,a=n.heroIcons!==!1,l=this.iconData;this.icons.forEach((o,c)=>{let h=n.heroGrowth??1,u=n.heroScale??1;o.kind==="skyline"&&(h=s.growth??1,u=s.size??1),o.kind==="range"&&(h=1,u=r.rangeIconScale??1);let d=a?je.clamp(e/o.k,1,Math.max(1,1+(o.max-1)*h)):1,f=o.kind==="landmark"?1+(d-1)*u:d*u;o.appear&&(f*=Fp(e,o.appear[0],o.appear[1])),o.vanish&&a&&(f*=1-Fp(e,o.vanish[0],o.vanish[1])),f*=o.near,f<.02&&(f=0),l.set([o.pos.x,o.pos.y,o.pos.z,f,Math.cos(o.rot),Math.sin(o.rot),0,0],c*8)}),this.iconTex.needsUpdate=!0}};var At=(i,e,t,n=0,s=0,r=0)=>new Gt(i,e,t).translate(n,s+e/2,r),$n=(i,e,t,n,s=0,r=0,a=0)=>new ot(i,e,t,n).translate(s,r+t/2,a),Vb=(i,e,t,n=0,s=0,r=0)=>new mt(i,e,t).translate(n,s+e/2,r),Ls=(i,e)=>new Ei(i.map(([t,n])=>new Me(t,n)),e),ai=(i,e,t=1,n=1,s=1)=>{let r=new zt(i,1),a=r.attributes.position,l=dt(e);for(let o=0;o<a.count;o++){let c=.88+l()*.24;a.setXYZ(o,a.getX(o)*c*t,a.getY(o)*c*n,a.getZ(o)*c*s)}return r},nt={red:"#a65c40",red2:"#b5704c",cream:"#d3b48a",dark:"#7e4a35",rust:"#94503a",iron:"#6e3f30",sand:"#d8c49a",white:"#e4dccb",green:"#768c55",dkgreen:"#55703f",water:"#5b8e98",stone:"#8f8476"},es=(i,e,t=0)=>(n,s)=>e[Math.max(0,Math.min(e.length-1,Math.floor((s-t)/i*e.length)))];function Yt(i,e,t,n,s=[nt.dark,nt.red,nt.red2,nt.red,nt.cream],r=nt.cream){let a=new ot(1,1.12,t,9,s.length),l=a.attributes.position,o=dt(n),c=Array.from({length:10},()=>.82+o()*.3);for(let h=0;h<l.count;h++){let u=Math.atan2(l.getZ(h),l.getX(h)),d=Math.floor((u+Math.PI)/(2*Math.PI)*9)%9;l.setX(h,l.getX(h)*i*c[d]),l.setZ(h,l.getZ(h)*e*c[d])}return a.translate(0,t/2-.06,0),z(a,(h,u)=>u>t-.08?r:es(t,s,-.06)(h,u))}function Cn(i,e,t,n,s,r=6){let a=dt(n),l=[];for(let o=0;o<r;o++){let c=i/r,h=-i/2+c*(o+.5),u=e*(.85+a()*.3);l.push(z(At(c*1.08,u,t*(.8+a()*.4),h,-.06,(a()-.5)*t*.4).rotateY((a()-.5)*.08),es(u,s,-.06)))}return l}var oi=(i,e,t,n,s=0,r=0,a=nt.dkgreen)=>{let l=dt(e),o=[];for(let c=0;c<i;c++)o.push(z(new zt(.16+l()*.08,0).translate(s+(l()-.5)*t,.12,r+(l()-.5)*n),a));return o},Ba=(i,e,t=0,n=0)=>z(At(i,.05,e,t,0,n),nt.water);function Wb(){return Ve([Yt(2.3,1,1.25,1,void 0,"#b07a55").translate(-.2,0,-1.25),Yt(2.5,1.1,1.15,2,void 0,"#a8714e").translate(.3,0,1.25),...oi(9,3,3.6,.5),Ba(1.2,.18,-.6,0),...[[-1,-1.2],[-.2,-1.4],[.8,1.1],[1.4,1.4]].map(([i,e],t)=>z(new Qt(.26,7,4,0,6.3,0,1.6).translate(i,1.12-t*.03,e),"#b9825a"))])}function Xb(){let i=[nt.iron,nt.rust,nt.iron,nt.rust,nt.iron,nt.red2];return Ve([Yt(1.4,1.1,.65,4,i,"#a08a5a").translate(-1.2,0,-1),Yt(1.3,1.2,.6,5,i,"#a08a5a").translate(1.3,0,-1.1),Yt(1.5,1,.62,6,i,"#a08a5a").translate(-.9,0,1.3),Yt(1.2,1.1,.66,7,i,"#a08a5a").translate(1.5,0,1.2),Ba(5.5,.22,0,.1),z(At(.22,.05,4.5,.2,0,0),nt.water),...oi(8,8,4.5,.4,0,.1)])}function Yb(){let i=[nt.dark,nt.red2,"#b98458",nt.red2,nt.cream];return Ve([...Cn(6,.75,.9,9,i).map(e=>e.translate(0,0,-.75)),...Cn(6,.7,.9,10,i).map(e=>e.translate(0,0,.75)),Ba(6.4,.55),...oi(10,11,5.5,2.4,0,0,nt.green).map(e=>e.translate(0,.7,0))]).rotateY(.35)}function $b(){let i=["#7a6a55","#a8875f","#c4a273","#a8875f"];return Ve([...Cn(3.5,.6,.8,12,i,4).map(e=>e.translate(0,0,-.6)),...Cn(3.5,.6,.8,13,i,4).map(e=>e.translate(0,0,.6)),z(At(3.6,.05,.4),"#4f7a45"),z(At(.12,.55,.05,.6,0,-.17),"#e6eef0"),...oi(8,14,3,.3,0,0,"#4f7a45")]).rotateY(-.4)}function qb(){let i=dt(15),e=[z($n(2.1,2.2,.06,18,0,-.04),"#869a5e")];for(let t=0;t<18;t++){let n=t/18*Math.PI*2,s=2.25,r=.55+i()*.45+(Math.sin(n)>.3?.25:0),a=new mt(.55,r,5).translate(0,r/2-.05,0).rotateZ(-.25).rotateY(-n).translate(Math.cos(n)*s,0,Math.sin(n)*s*.8);e.push(z(a,(l,o)=>o>r*.6?"#9b8670":"#8a6a50"))}return e.push(...oi(10,16,2.6,2,0,0,"#5f7a45")),Ve(e)}function Kb(){let i=["#b9a688","#ddd0b6","#cbbb9c","#e4dac6"];return Ve([...Cn(5.5,.85,1,17,i).map(e=>e.translate(0,0,-.75)),...Cn(5.5,.8,1,18,i).map(e=>e.translate(0,0,.75)),z(At(5.8,.05,.6),"#6f8a4c"),...oi(14,19,5,.45,0,0,"#4f6f3c"),Ba(5.6,.12)]).rotateY(.9)}function Zb(){let i=[nt.dark,nt.red,nt.red2,nt.red];return Ve([...Cn(1.8,.8,.7,20,i,3).map(e=>e.translate(-1.15,0,0)),...Cn(1.8,.75,.7,21,i,3).map(e=>e.translate(1.15,0,0)),z($n(.5,.5,.05,10,0,-.02,.6),nt.water),...oi(4,22,.8,.4,0,1)])}function jb(){let i=[nt.dark,nt.red,nt.red2,nt.red,nt.dark];return Ve([z(At(1.2,1.1,.9,-.7,-.06),es(1.1,i,-.06)),z(At(1.2,1.2,.9,.7,-.06),es(1.2,i,-.06)),...oi(3,23,.1,.6)])}function Jb(){let i=["#8a4a36","#c99a6e","#a65c40","#d6b88e","#a65c40"],e=new ti(.38,.13,5,10,Math.PI).translate(0,.62,0);return Ve([...Cn(5,.6,.9,24,i).map(t=>t.translate(0,0,-.7)),...Cn(5,.55,.9,25,i).map(t=>t.translate(0,0,.7)),Ba(5.2,.4),z(e.translate(0,0,1.1),es(1.1,i,.1)),z(At(.3,.65,.3,-.38,-.05,1.1),es(.65,i)),z(At(.3,.65,.3,.38,-.05,1.1),es(.65,i))]).rotateY(.6)}function Qb(){let i=dt(26),e=[],t=["#b06a48","#a35d3f","#b8784f","#9a5a3c"];for(let n=0;n<16;n++){let s=i()*6.28,r=Math.sqrt(i())*2.4,a=.22+i()*.25,l=Math.cos(s)*r,o=Math.sin(s)*r;if(e.push(z(ai(a,30+n,1.1,.95,1).translate(l,a*.75,o),t[n%4])),i()<.45){let c=a*(.55+i()*.3);e.push(z(ai(c,60+n).translate(l+(i()-.5)*.1,a*1.55+c*.8,o),t[(n+1)%4]))}}return Ve(e)}function eM(){let i=dt(27),e=[z($n(2.3,2.4,.05,16,0,-.03),"#ddc996")];for(let t=0;t<46;t++){let n=i()*6.28,s=Math.sqrt(i())*2.1,r=.18+i()*.34;e.push(z(new mt(.06+i()*.06,r,5).translate(Math.cos(n)*s,r/2-.02,Math.sin(n)*s),t%3?"#cdb580":"#bfa271"))}return Ve(e)}function tM(){let i=Ls([[3.4,0],[3,.12],[2.6,.3],[0,.3]],12).scale(1,1,.42).translate(0,-.06,0);return Ve([z(i,"#8c5a40"),Yt(2.5,1,.62,28,[nt.dark,nt.red,nt.red2,nt.red],"#a07a58").translate(0,.22,0)]).rotateY(.1)}function nM(){return Ve([z(Ls([[1,0],[.7,.18],[.3,.3],[0,.32]],9).translate(0,-.05,0),"#b9774f"),z(new ot(.17,.3,1.4,7,4).translate(0,.95,0),es(1.4,[nt.red,nt.red2,nt.cream,nt.white],.25))])}function iM(){let i=["#c98a55","#e0c49a","#e9e0cf","#c98a55","#e6dccb"];return Ve([Yt(1.3,.7,.5,29,i,"#bfa27a").translate(-1.2,0,0),Yt(.9,.6,.55,31,i,"#bfa27a").translate(.6,0,.5),Yt(.7,.5,.45,32,i,"#bfa27a").translate(1.6,0,-.6)])}function sM(){let i=dt(33),e=[];for(let t=0;t<55;t++){let n=i()*6.28,s=.9+Math.sqrt(i())*2.6,r=.1+i()*.14;e.push(z(new mt(r,r*(1.1+i()*.6),6).translate(Math.cos(n)*s,r*.5,Math.sin(n)*s),i()<.3?"#d6c2b0":"#e4dccb"))}for(let t=0;t<6;t++)e.push(z(At(.28,.16,.22,t%3*.36-.36,-.03,Math.floor(t/3)*.36-.18),"#d9ccb4"),z(At(.29,.04,.23,t%3*.36-.36,.13,Math.floor(t/3)*.36-.18),"#9a9a92"));return e.push(z(Vb(.5,.25,8,.2,-.03,-.75),"#c9b08a"),z(new ot(.12,.12,.3,8).rotateX(Math.PI/2).translate(.2,.42,-.75),"#8a8f96")),e.push(z(new mt(.22,.42,4).translate(.2,.44,-.75),"#6a6a66")),Ve(e)}function rM(){let i=dt(34),e=[];for(let t=0;t<7;t++){let n=t%4*.5-.75,s=Math.floor(t/4)*.6-.3,r=.12+i()*.16;e.push(z(At(.36,r,.05,n,-.03,s-.15),"#b9a58a"),z(At(.05,r*.8,.3,n-.16,-.03,s),"#a8957a")),i()<.4&&e.push(z(At(.36,r*.7,.05,n,-.03,s+.15),"#b9a58a"))}return e.push(z(new ot(.02,.06,.7,4).translate(0,.33,0).rotateZ(.25).translate(1.2,0,.3),"#7a7a76")),e.push(z(new ot(.15,.15,.02,10).rotateX(1.3).rotateZ(.5).translate(1.36,.66,.32),"#8a8a84")),Ve(e)}function Hp(i,e,t,n,s=!0){let r=[z(At(i,.26,e,0,-.03),t),z(new mt(Math.hypot(i,e)*.56,.18,4).rotateY(Math.PI/4).scale(i/Math.hypot(i,e)*1.4,1,e/Math.hypot(i,e)*1.4).translate(0,.32,0),n)];if(s){r.push(z(At(i*1.05,.025,.25,0,.2,e/2+.12),n));for(let a of[-i/2,0,i/2])r.push(z(At(.025,.22,.025,a,-.02,e/2+.23),"#e8e0cc"))}return r}function Gp(){return Ve([...Hp(.8,.5,"#e6dcc4","#8a5a3a"),z(At(.6,.025,.4,1,.24,.2),"#c9473a"),...[[.75,.05],[1.25,.05],[.75,.35],[1.25,.35]].map(([i,e])=>z(At(.03,.25,.03,i,-.02,e),"#e8e0cc")),z($n(.012,.012,.6,4,-.6,-.02,.5),"#8a8f96"),z(new ot(.12,.12,.03,10).rotateX(Math.PI/2).translate(-.6,.62,.5),"#c9473a"),z(At(.75,.16,.16,.4,-.02,.9),"#7a1f2a"),z(At(.6,.18,.16,-.35,-.02,.9),"#c9c2b4"),z(At(.6,.18,.16,-1,-.02,.9),"#c9c2b4")])}function zp(i="#d9c9a8",e="#8a8f96"){return Ve([...Hp(1,.55,i,e),z($n(.12,.12,.2,8,1,.25,-.2),"#c9ccce"),z(At(.2,.28,.2,1,-.03,-.2),"#7a5a3a"),...[0,1,2,3].map(t=>z(At(.25,.12,.13,-.9+t*.32,-.02,.85),["#c9473a","#e6dcc4","#55606b","#b5785a"][t]))])}function aM(){let i=[z(At(1.4,.15,.8,0,-.05),"#b9a58a"),z(ai(.55,35,1.35,.85,.8).translate(0,.95,0),"#e6dfcc"),z(ai(.3,36,1,.95,.85).translate(.78,1.15,0),"#e6dfcc")];for(let[e,t]of[[-.45,-.25],[.45,-.25],[-.45,.25],[.45,.25]])i.push(z($n(.08,.08,.5,6,e,.1,t),"#d9d0bb"));for(let e of[-.2,.2])i.push(z(new ti(.14,.05,5,10,5).translate(.8,1.25,e),"#a08a6a"));return Ve(i)}function oM(){let i=[z(At(1.6,.15,.7,0,-.05),"#b9a58a")];for(let e=0;e<7;e++){let t=.3+e*.36,n=.7,s=.32-e*.03;i.push(z(new Qt(s,9,6).scale(1,.95,.9).translate(Math.cos(t)*n,.25+Math.sin(t)*n,0),e%2?"#d0886a":"#c47a5e"))}i.push(z(new mt(.16,.4,5).rotateZ(1.6).translate(-.75,.42,0),"#c47a5e"));for(let e of[-.12,.12])i.push(z(new ot(.01,.015,.9,3).rotateZ(-.9).translate(.95,1,e),"#a86a52"));return Ve(i)}function lM(){let i=new Qt(.5,10,8).scale(1,1.45,1).translate(0,.78,0),e=[z(At(1.2,.15,1.2,0,-.05),"#b9a58a"),z(i,(t,n,s)=>(Math.floor((Math.atan2(s,t)+3.2)*1.6)+Math.floor(n*6))%2?"#c9963e":"#b9853a")];for(let t=0;t<7;t++)e.push(z(new mt(.09,.5,4).rotateZ(.35).rotateY(t/7*6.28).translate(0,1.6,0),"#6f8a4c"));return Ve(e)}function cM(){let i=ai(1,37,4.2,.55,1.6),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getY(t);n<0&&(n*=.05),e.setY(t,n*(1+.25*e.getX(t)/4.2))}return i.translate(0,-.05,0),Ve([z(i,(t,n)=>n>.42?"#9a6448":n>.2?"#a86e4c":"#8a5a40"),...oi(10,38,8,3.6,0,0,"#7d8a55").map(t=>t.scale(1,.5,1))]).rotateY(-.2)}function hM(){let e=Cn(9,.8,1.1,39,["#6a4a36","#a8714a","#8a5a3e","#b9875c","#7f8a55"],9);return e.push(z(At(.18,.75,.05,.6,0,.56),"#e6eef0"),z($n(.35,.35,.05,10,.6,-.02,.95),nt.water)),e.push(...oi(26,40,9,1.2,0,1.4,"#4f7a3c")),Ve(e).rotateY(.15)}function uM(){let i=dt(41),e=[];return[[0,0,1],[1.2,.5,.75],[-1.1,.4,.8],[.5,-1,.6],[-.4,1.2,.55]].forEach(([t,n,s],r)=>{let a=Ls([[.6,0],[.55,.35],[.45,.8],[.3,1.15],[.12,1.3],[0,1.32]],7).scale(s,s*(.9+i()*.4),s).translate(t,-.05,n);e.push(z(a,(l,o)=>o<.3*s?"#5f7a45":"#7d7f72"))}),Ve(e)}function dM(){let i=ai(1,42,1.2,.45,6),e=i.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)<0&&e.setY(t,e.getY(t)*.6);return Ve([z(i.translate(0,.05,0),(t,n)=>n>.3?"#6f8a4c":"#e2d3a8"),z($n(.25,.25,.04,9,.1,.37,-1.4),"#4f8fa0"),z($n(.2,.2,.04,9,-.1,.36,1.2),"#4f8fa0")]).rotateY(.25)}function fM(){let i=dt(43),e=[];for(let t=0;t<7;t++){let n=i()*6.28,s=.6+i()*2.2,r=Math.cos(n)*s,a=Math.sin(n)*s,l=.35+i()*.45;e.push(z($n(l*1.15,l*1.2,.06,9,r,-.03,a),"#eee8da"),z(ai(l,44+t,1,.55,.8).translate(r,0,a),"#6a8a4a"))}return Ve(e)}function pM(){let i=new ti(1,.12,4,16,Math.PI).rotateX(Math.PI/2).scale(1,.4,1);return Ve([z(i,"#f0eadc"),z(ai(.9,45,1.4,.4,.7).translate(0,0,-.6),"#6f8a4c"),...[[-1.2,.9,.9],[-.5,1.2,1.1],[.3,1,.85]].map(([e,t,n],s)=>z(new mt(.45,n,6).translate(e,n/2-.05,t),s%2?"#b39a8a":"#a88e7e"))])}function mM(){let i=dt(46),e=[z(Ls([[1.1,0],[.8,.25],[.3,.4],[0,.42]],9).translate(0,-.05,0),"#6f7f50")];for(let t=0;t<10;t++){let n=i()*6.28,s=i()*.5,r=.3+i()*.4;e.push(z(new ot(.03,.12,r,5).translate(Math.cos(n)*s,.35+r/2,Math.sin(n)*s),"#8f8476"))}return Ve(e)}function gM(){return Ve([z(Ls([[1.5,0],[1.25,.32],[1.05,.35],[.95,.12]],18).translate(0,-.05,0),(i,e)=>e>.3?"#6f7f50":"#7f8a6a"),z($n(1,1,.1,18,0,0),"#4a82a0")])}function yM(){return Ve(Cn(14,1.4,.8,47,["#8a6a4a","#c49a6a","#ddc8a2","#c49a6a","#e8e0cc"],10).map(e=>e.translate(0,-.1,0)))}function xM(){let i=[];return[[-1,1,.9],[0,1.2,1.1],[1,.9,.8]].forEach(([e,t,n],s)=>{let r=new Wi;r.moveTo(-.5,0),r.lineTo(.5,0),r.lineTo(-.35,n),r.lineTo(-.5,0);let a=new _s(r,{depth:3.4*t,bevelEnabled:!1,steps:3}).translate(0,-.06,-1.7*t).rotateY(Math.PI/2).translate(0,0,e);i.push(z(a,(l,o)=>o<n*.35?"#6f8a4c":o>n*.75?"#b39a7a":"#9a7f62"))}),Ve(i).rotateY(.25)}function vM(){let e=[z(new mt(1.5,1.6,7,2).translate(0,.7000000000000001,0),(n,s)=>s>.8800000000000001?"#eeece6":"#7f8a6a")];for(let n=0;n<5;n++){let s=n/4,r=1.4-s*1.25,a=.1+s*(1.6*.78);e.push(z(At(.03,.22,.03,r,a,.35),"#5a5a58"))}let t=new Gt(Math.hypot(1.25,1.6*.78),.015,.015).rotateZ(-Math.atan2(1.6*.78,1.25)).translate(.78,.32+1.6*.39,.35);e.push(z(t,"#3a3a38"));for(let n=0;n<4;n++)e.push(z(At(.18,.12,.14,1.3+n%2*.25,-.03,-.3+n*.22),"#d9cbb0"),z(new mt(.14,.1,4).rotateY(Math.PI/4).translate(1.3+n%2*.25,.14,-.3+n*.22),"#9a4426"));return Ve(e)}function Bp(i){let e=[i*.8,i*1.1],t=[i*.3,i*.45],n=[i*.5,i*.75];return[[Wb,131.49,-24.25,{near:2.6,k:380,max:8,rot:.3},"canyons"],[Xb,118.35,-22.45,{near:2.4,k:380,max:8},"canyons"],[Yb,132.45,-14.3,{near:2.6,k:380,max:8},"canyons"],[$b,150.38,-33.62,{near:2.6,k:150,max:2,vanish:t},"canyons"],[qb,138.6,-31.53,{near:2.8,k:380,max:7.5},"canyons"],[Kb,148.2,-25.05,{near:2.6,k:380,max:8.5},"canyons"],[Zb,132.68,-23.69,{near:2.8,k:150,max:2.5,vanish:t},"canyons"],[jb,133.33,-23.72,{near:2.8,k:150,max:2.5,vanish:t},"canyons"],[Jb,114.4,-27.6,{near:2.6,k:280,max:6,vanish:e},"canyons"],[Qb,134.26,-20.56,{near:2.8,k:320,max:9},"outback"],[eM,115.16,-30.6,{near:2.6,k:300,max:6,vanish:e},"outback"],[tM,131.93,-25.49,{near:2.6,k:300,max:4,vanish:[1300,1900]},"outback"],[nM,133.83,-24.93,{near:3,k:200,max:3,vanish:n},"outback"],[iM,134.58,-28.85,{near:2.8,k:200,max:3,vanish:t},"outback"],[sM,134.75,-29.01,{near:2.6,k:320,max:8},"outback"],[rM,138.27,-30.07,{near:3,k:200,max:3,vanish:n},"outback"],[Gp,130.9,-31.45,{near:3,k:250,max:5,vanish:e},"outback"],[()=>zp("#d9c9a8","#8a8f96"),139.35,-25.9,{near:3,k:300,max:8},"outback"],[()=>zp("#c99a90","#8a8f96"),135.45,-27.55,{near:3,k:250,max:5,vanish:e},"outback"],[Gp,133.2,-25.2,{near:3,k:200,max:3,vanish:n,rot:1.2},"outback"],[cM,117.6,-24.33,{near:2.6,k:350,max:9},"outback"],[yM,130.2,-31.62,{near:2.2,k:300,max:7,rot:.12},"outback"],[aM,149.72,-34.75,{near:3,k:120,max:2.5,vanish:t},"big"],[oM,153.52,-28.86,{near:3,k:120,max:2.5,vanish:t},"big"],[lM,152.95,-26.62,{near:3,k:120,max:2.5,vanish:t},"big"],[hM,132.9,-12.95,{near:2.4,k:350,max:8,rot:1.4},"coast"],[uM,152.95,-26.9,{near:2.8,k:150,max:3,vanish:n},"coast"],[dM,153.15,-25.25,{near:2.6,k:300,max:5,vanish:e,y:0},"coast"],[fM,148.95,-20.25,{near:2.4,k:300,max:5,vanish:e,y:.02},"coast"],[pM,148.28,-42.12,{near:2.8,k:200,max:3,vanish:n},"coast"],[mM,144.73,-37.33,{near:3,k:120,max:2.5,vanish:t},"coast"],[gM,140.78,-37.85,{near:3,k:160,max:3,vanish:n},"coast"],[xM,142.5,-37.2,{near:2.6,k:200,max:3.5,vanish:n},"coast"],[vM,146.44,-37.15,{near:2.6,k:160,max:2.5,vanish:t},"coast"]]}function Op(i,e){let t=dt(e*7+3),n=[],s=(r,a,l)=>z(Ls([[r,0],[r*.85,a*.4],[r*.6,a],[0,a]],10).translate(0,-.06,0),l);if(i==="mesas"){let r=3+Math.floor(t()*2);for(let a=0;a<r;a++){let l=t()*6.28,o=a?1.1+t()*1.1:0,c=a?.45+t()*.4:1+t()*.3,h=.4+t()*.35;n.push(s(c*1.55,.14,"#9a6248").translate(Math.cos(l)*o,0,Math.sin(l)*o)),n.push(Yt(c,c*(.6+t()*.4),h,e*11+a,void 0,"#a87252").translate(Math.cos(l)*o,.08,Math.sin(l)*o))}}else if(i==="buttes"){n.push(s(2.2,.12,"#9a6248"));for(let r=0;r<5;r++){let a=t()*6.28,l=.4+t()*1.4,o=.22+t()*.22,c=.7+t()*.6;n.push(Yt(o,o*.85,c,e*13+r,[nt.dark,nt.rust,nt.red,nt.red2,nt.red],"#a87252").translate(Math.cos(a)*l,.04,Math.sin(a)*l))}n.push(Yt(.7,.5,.45,e*13+9,void 0,"#a87252").translate(-.9,.04,.6))}else if(i==="tors"){let r=["#9a6a52","#8f7666","#a47658","#877468"];n.push(z(Ls([[1.5,0],[1.3,.3],[.8,.55],[0,.65]],11).scale(1,1,.75).translate(0,-.06,0),"#94705a"));for(let a=0;a<12;a++){let l=t()*6.28,o=.6+Math.sqrt(t())*1.6,c=.2+t()*.3,h=Math.cos(l)*o,u=Math.sin(l)*o*.8;n.push(z(ai(c,e*17+a,1.1,.9,1).translate(h,c*.7,u),r[a%4]))}n.push(z(ai(.5,e*19,1.2,.85,1).translate(.1,.75,0),"#a47658"))}else{let r=["#8a5a40","#a2714c","#b38d64","#a2714c"];for(let a=0;a<4;a++){let l=-.9+a*.6+(t()-.5)*.2,o=1.9;for(let c of Cn(1.15,.5+t()*.2,.7,e*23+a,r,3))n.push(c.rotateY(-l-Math.PI/2).translate(Math.cos(l)*o,0,Math.sin(l)*o))}n.push(Yt(.75,.55,.55,e*29,r,"#a8845e").translate(-.5,0,-.2),Yt(.45,.4,.45,e*31,r,"#a8845e").translate(.5,0,.6))}return Ve(n).rotateY(t()*6.28)}var hc=[[115,-24.6,"mesas",1],[122.3,-21.3,"buttes",1],[125.3,-19.6,"mesas",1],[124.6,-23.6,"tors",1],[127.6,-24.4,"mesas",1],[125.6,-27.4,"buttes",1],[122,-26.2,"tors",1],[129.6,-28.6,"mesas",1],[129.8,-20.2,"buttes",1],[127.4,-21.3,"tors",2],[136.2,-21.9,"tors",1],[137.6,-18.9,"mesas",1],[133.9,-17.6,"buttes",2],[130.6,-16.6,"mesas",1],[136.7,-25.3,"buttes",1],[129.3,-23.6,"tors",2],[133,-27.6,"tors",1],[135.6,-30.2,"mesas",1],[137.9,-26.6,"buttes",2],[133.1,-30,"mesas",2],[139.6,-29.4,"jumpups",1],[141.7,-29.6,"jumpups",1],[142.2,-31.6,"tors",2],[139.8,-21.7,"tors",1],[141.2,-24,"jumpups",1],[143.4,-22.4,"jumpups",1],[142.6,-26.3,"mesas",2],[138.6,-23.7,"buttes",2],[118.6,-27.8,"tors",2],[120.8,-23.6,"mesas",2],[131.8,-21,"mesas",2],[126.4,-30.2,"tors",2]],Vp=[[118.35,-22.45],[132.45,-14.3],[150.38,-33.62],[132.68,-23.69],[133.33,-23.72],[138.6,-31.53],[152.95,-26.9],[148.28,-42.12],[144.73,-37.33],[140.78,-37.85],[142.5,-37.2],[146.44,-37.15],[148.2,-25.05],[131.49,-24.25]];function qn(i,e,t){i=i.index?i.toNonIndexed():i;let n=i.attributes.position.count,s=new ge(e),r=new Float32Array(n*3),a=new Float32Array(n);for(let l=0;l<n;l++)r[l*3]=s.r,r[l*3+1]=s.g,r[l*3+2]=s.b,a[l]=t;return i.setAttribute("color",new rt(r,3)),i.setAttribute("aTint",new rt(a,1)),i.deleteAttribute("uv"),i}function _M(){let i=new ot(.05,.09,.62,5,1,!0).translate(0,.31,0),e=new ot(.025,.04,.35,4,1,!0).rotateZ(.6).translate(.1,.6,0),t=new zt(.34,0).scale(1.15,.7,1.05).translate(.02,.86,0),n=new zt(.24,0).scale(1.1,.75,1).translate(.24,.72,.08),s=new zt(.22,0).scale(1,.75,1.1).translate(-.2,.74,-.1);return Rn([qn(i,"#e6ddd0",0),qn(e,"#d9cfc0",0),qn(t,"#ffffff",1),qn(n,"#f0f0f0",1),qn(s,"#e8e8e8",1)])}function bM(){let i=new ot(.05,.08,.5,5,1,!0).translate(0,.25,0),e=new zt(.42,0).scale(1,.85,1).translate(0,.78,0),t=new zt(.28,0).translate(.08,1.08,.05);return Rn([qn(i,"#8a6a4a",0),qn(e,"#ffffff",1),qn(t,"#f4f4f4",1)])}function MM(){let i=new zt(.3,0).scale(1.3,.55,1.2).translate(0,.14,0),e=new zt(.2,0).scale(1.2,.6,1.2).translate(.28,.1,.12);return Rn([qn(i,"#ffffff",1),qn(e,"#eeeeee",1)])}function wM(){return qn(new Vi(.5,0).scale(1.2,.55,.9).translate(0,.12,0),"#ffffff",1)}function SM(){let i=new mt(1,1,5,2).translate(0,.5,0),e=i.attributes.position,t=dt(5);for(let c=0;c<e.count;c++){let h=e.getY(c),u=Math.hypot(e.getX(c),e.getZ(c));if(h>.01&&h<.99){let d=1+(t()-.5)*.25;e.setX(c,e.getX(c)*d*(h<.4?1.15:.9)),e.setZ(c,e.getZ(c)*d),e.setY(c,h+(t()-.5)*.08)}u<.001&&h>.9&&e.setX(c,.08)}let n=i.toNonIndexed();n.computeVertexNormals();let s=n.attributes.position.count,r=new Float32Array(s*3),a=new Float32Array(s),l=new ge("#ffffff"),o=new ge("#f4f1ea");for(let c=0;c<s;c++){let h=n.attributes.position.getY(c),u=h>.72?o:l;r[c*3]=u.r,r[c*3+1]=u.g,r[c*3+2]=u.b,a[c]=h>.72?.25:1}return n.setAttribute("color",new rt(r,3)),n.setAttribute("aTint",new rt(a,1)),n.deleteAttribute("uv"),n}var uc=class{constructor(e,t){this.scene=e,this.T=t,this.group=new Bt,e.add(this.group),this.treeFade={value:new Me(450,900)},this.rockFade={value:new Me(450,900)};let n=s=>Ji(new kt({vertexColors:!0,roughness:.9,flatShading:!0}),s,{tint:!0});this.treeMat=n(this.treeFade),this.rockMat=n(this.rockFade),this.treeDepth=Qi(this.treeFade),this.rockDepth=Qi(this.rockFade),this.geos={gum:_M(),trop:bM(),shrub:MM(),rock:wM(),peak:SM()},this.sets=[]}rebuild(e,t){for(let x of this.sets)x.dispose();this.sets=[];let n=this.T,s=n.G,r=n.weights,a=e.trees,l=e.palette;this.treeFade.value.set(a.fadeStartKm,a.fadeEndKm),this.rockFade.value.set(a.fadeStartKm*.8,a.fadeEndKm*.8);let o=dt(1234),c={gum:[],trop:[],shrub:[],rock:[]},h=n.N,u=8,d={gum:new Float32Array(h),trop:new Float32Array(h),shrub:new Float32Array(h)},f=0,p=a.clumping;for(let x=0;x<h;x++){if(s.mask[x]<160||n.lakeType[x])continue;let T=x*u,R=p>0?Math.max(0,Math.min(1,.5+Yn(n.lon[x]*2.1+9,n.lat[x]*2.1,3)*1.8*p+(1-p)*.5)):1,L=s.elev[x]>e.biomes.alpineStartM+350?.2:1,U=(r[T+Ze.bush]*1+r[T+Ze.farm]*.06+r[T+Ze.alpine]*.55*L+r[T+Ze.coast]*.08+r[T+Ze.scrub]*.05)*(.25+.75*R),N=r[T+Ze.tropical]*(.25+.75*R)*(.35+.65*s.rain[x]/255),G=r[T+Ze.scrub]*.45+r[T+Ze.desert]*.16+r[T+Ze.tropical]*.08;d.gum[x]=U,d.trop[x]=N,d.shrub[x]=G,f+=U+N+G}let g=a.maxCount*a.density/Math.max(1,f),m={gum:[new ge(l.bush).multiplyScalar(.75),new ge("#7f9a6a"),new ge("#5c7a4c")],trop:[new ge(l.tropical).multiplyScalar(.7),new ge("#2f7a3f"),new ge("#4f8f3a")],shrub:[new ge(l.scrub).lerp(new ge("#8a9a5a"),.6),new ge("#9aa46a"),new ge("#b5a86a")]},v=Math.abs(n.dx),_=Math.abs(n.dz),b={gum:2.6,trop:2.4,shrub:1.4};for(let x=0;x<h;x++)for(let T of["gum","trop","shrub"]){let R=d[T][x]*g;for(;R>0;){if(o()<Math.min(1,R)){let L=n.X[x]+(o()-.5)*v,U=n.Z[x]+(o()-.5)*_,N=n.heightAt(L,U);if(N>.05){let G=b[T]*a.scale*(.65+o()*.7),W=m[T],F=W[Math.floor(o()*W.length)].clone().multiplyScalar(.85+o()*.3);c[T].push({x:L,y:N-.05,z:U,sx:G,sy:G*(.85+o()*.35),sz:G,rot:o()*6.28,color:F})}}R-=1}}let A=e.rocks,M=new ge(A.colour),I=9e3*A.density;for(let x=0;x<I*4&&c.rock.length<I;x++){let T=Math.floor(o()*h);if(s.mask[T]<180||n.lakeType[T])continue;let R=T*u,L=r[R+Ze.desert]*.5+r[R+Ze.scrub]*.25+r[R+Ze.alpine]*.6+Math.min(1,n.slopeAt(n.X[T],n.Z[T])*4)*.6;if(o()>L)continue;let U=1+Math.floor(o()*3);for(let N=0;N<U;N++){let G=n.X[T]+(o()-.5)*v*1.2,W=n.Z[T]+(o()-.5)*_*1.2,F=n.heightAt(G,W);if(F<.05)continue;let J=1.2*A.scale*(.5+o()*1.1),ae=M.clone().lerp(new ge(r[R+Ze.alpine]>.5?"#8a8a86":"#c08060"),o()*.5).multiplyScalar(.8+o()*.3);c.rock.push({x:G,y:F-.1,z:W,sx:J,sy:J*(.6+o()),sz:J,rot:o()*6.28,color:ae})}}c.peak=[];let C=e.rocks.peaks||0;if(C>0){let x=[],{nx:T}=s;for(let N=T*3;N<h-T*3;N++){let G=s.elev[N];if(G<e.rocks.peakMinM||s.mask[N]<200)continue;let W=!0;for(let F of[-3,3,-3*T,3*T,-2-2*T,2+2*T,2-2*T,-2+2*T])if(s.elev[N+F]>G){W=!1;break}W&&x.push(N)}x.sort((N,G)=>s.elev[G]-s.elev[N]);let R=[],L=e.rocks.peakSpacingKm,U=new ge(e.rocks.peakColour||"#8e877c");for(let N of x){if(R.length>=C)break;let G=n.X[N],W=n.Z[N];if(R.some(ye=>Math.hypot(ye.x-G,ye.z-W)<L))continue;let F=s.elev[N],J=(5+Math.min(1,(F-e.rocks.peakMinM)/1200)*9)*e.rocks.peakScale*(.8+o()*.4),ae=J*(1.5+o()*.5),ce=n.heightAt(G,W);c.peak.push({x:G,y:ce-ae*.15,z:W,sx:J,sy:ae,sz:J*(.8+o()*.4),rot:o()*6.28,color:U.clone().multiplyScalar(.85+o()*.3)}),R.push({x:G,z:W});for(let ye=0;ye<2;ye++){let Ne=o()*6.28,be=J*(1.1+o()*.6),oe=G+Math.cos(Ne)*be,$=W+Math.sin(Ne)*be,ie=n.heightAt(oe,$);if(ie<.1)continue;let xe=J*(.45+o()*.25);c.peak.push({x:oe,y:ie-xe*.1,z:$,sx:xe,sy:xe*(.8+o()*.4),sz:xe,rot:o()*6.28,color:U.clone().multiplyScalar(.8+o()*.3)})}}}let w=e.rocks.ridgePeaks||0;if(w>0){let{nx:x}=s,T=e.rocks.ridgeMinM??300,R=e.rocks.ridgeProminenceM??120,L=4,U=[-L,L,-L*x,L*x,-L-L*x,L+L*x,L-L*x,-L+L*x,-2*L,2*L,-2*L*x,2*L*x],N=[];for(let be=x*2*L+2*L;be<h-x*2*L-2*L;be++){let oe=s.elev[be];if(oe<T||s.mask[be]<210||n.lakeType[be])continue;let $=s.elev;if(!(oe>=$[be-2]&&oe>=$[be+2]||oe>=$[be-2*x]&&oe>=$[be+2*x]||oe>=$[be-2-2*x]&&oe>=$[be+2+2*x]||oe>=$[be+2-2*x]&&oe>=$[be-2+2*x]))continue;let xe=oe;for(let B of U)xe=Math.min(xe,$[be+B]);let De=oe-xe;De<R||N.push([be,De+(oe-T)*.15])}N.sort((be,oe)=>oe[1]-be[1]);let G=e.rocks.ridgeSpacingKm??14,W=Math.max(G,20),F=new Map,J=(be,oe)=>Math.floor(be/W)+","+Math.floor(oe/W),ae=(be,oe,$)=>{let ie=J(be,oe);F.has(ie)||F.set(ie,[]),F.get(ie).push([be,oe,$])};for(let be of c.peak)ae(be.x,be.z,be.sx);let ce=new ge(e.rocks.peakColour||"#8e877c"),ye=new ge("#9a6a4a"),Ne=0;for(let[be,oe]of N){if(Ne>=w)break;let $=n.X[be]+(o()-.5)*2,ie=n.Z[be]+(o()-.5)*2,xe=(2.4+Math.min(1,(oe-R)/500)*4.5)*(e.rocks.ridgeScale??1)*(.8+o()*.4),De=Math.floor($/W),B=Math.floor(ie/W),pe=!0;for(let Z=-2;Z<=2&&pe;Z++)for(let Q=-2;Q<=2&&pe;Q++)for(let[le,de,_e]of F.get(De+Z+","+(B+Q))||[])if(Math.hypot(le-$,de-ie)<Math.max(G,(_e+xe)*.75)){pe=!1;break}if(!pe)continue;let Te=n.heightAt($,ie);if(Te<.2)continue;let k=xe*(1.25+o()*.5),ee=be*u,te=ce.clone().lerp(ye,Math.min(1,(r[ee+Ze.desert]+r[ee+Ze.scrub])*.9)).multiplyScalar(.82+o()*.3);c.peak.push({x:$,y:Te-k*.15,z:ie,sx:xe,sy:k,sz:xe*(.75+o()*.45),rot:o()*6.28,color:te}),ae($,ie,xe),Ne++}this.ridgeCount=Ne}if(e.landmarks?.showNewLandmarks){let x=[[148.29,-35.61],[150.31,-33.73],[149.1245,-35.3081],[153.11,-30.3],...Vp].map(([T,R])=>st(T,R));c.peak=c.peak.filter(T=>x.every(([R,L])=>Math.hypot(T.x-R,T.z-L)>T.sx*1.1+9))}this.peakItems=c.peak,this.counts={gum:c.gum.length,tropical:c.trop.length,shrub:c.shrub.length,rock:c.rock.length,peaks:c.peak.length};for(let x of["gum","trop","shrub"])c[x].length&&this.sets.push(Ds(this.group,this.geos[x],this.treeMat,this.treeDepth,c[x],this.treeFade));if(c.peak.length){let x={value:new Me(1e5,2e5)};this.peakMat=this.peakMat||Ji(new kt({vertexColors:!0,roughness:.95,flatShading:!0}),x,{tint:!0}),this.peakDepth=this.peakDepth||Qi(x),this.sets.push(Ds(this.group,this.geos.peak,this.peakMat,this.peakDepth,c.peak,x,2e3))}c.rock.length&&this.sets.push(Ds(this.group,this.geos.rock,this.rockMat,this.rockDepth,c.rock,this.rockFade))}update(e){for(let t of this.sets)t.update(e)}};var EM=["#9fb8c8","#c9d3da","#b9a48a","#7f98ab","#dfe3e6","#a9b4bd"],Lu=["#c46a4a","#d9d2c4","#8a8f96","#b5785a","#e2dccf"];function TM(){let i=[],e=(t,n,s)=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv");let r=t.attributes.position.count,a=new ge(n),l=new Float32Array(r*3),o=new Float32Array(r);for(let c=0;c<r;c++)l[c*3]=a.r,l[c*3+1]=a.g,l[c*3+2]=a.b,o[c]=s;return t.setAttribute("color",new rt(l,3)),t.setAttribute("aTint",new rt(o,1)),t};return i.push(e(new Gt(1,.6,.75).translate(0,.3,0),"#ece2c8",0)),i.push(e(new mt(.78,.5,4,1).rotateY(Math.PI/4).scale(1,1,.78).translate(0,.85,0),"#ffffff",1)),Rn(i)}var dc=class{constructor(e,t){this.scene=e,this.T=t,this.group=new Bt,e.add(this.group),this.fade={value:new Me(900,1700)},this.glow={value:1},this.geo=new Gt(1,1,1).translate(0,.5,0),this.geo.deleteAttribute("uv"),this.mat=Ji(new kt({roughness:.55,metalness:.1,emissive:0}),this.fade,{windows:{glow:this.glow}}),this.depth=Qi(this.fade),this.house=TM(),this.houseMat=Ji(new kt({vertexColors:!0,roughness:.8,flatShading:!0,emissive:0}),this.fade,{tint:!0,windows:{glow:this.glow}}),this.sets=[]}_land(e,t){let n=this.T.indexAt(e,t);return n>=0&&this.T.G.mask[n]>150&&!this.T.lakeType[n]}rebuild(e){for(let o of this.sets)o.dispose();this.sets=[];let t=e.cities,n=[],s=[];this.fade.value.set(t.fadeStartKm,t.fadeEndKm),this.glow.value=t.windowGlow;let r=dt(99),a=o=>new ge(o[Math.floor(r()*o.length)]),l=t.scale;for(let o of this.T.G.places||[]){let[c,h]=st(o.lon,o.lat),u=0,d=0,f=3,p=20;o.tier==="metropolis"?(u=o.name==="Brisbane"?t.brisbaneTowers:t.metroTowers,d=t.suburbs*(o.name==="Brisbane"?.7:1),f=4.5,p=30):o.tier==="capital"?(u=t.capitalTowers*(o.name==="Perth"||o.name==="Adelaide"?1.2:.6),d=t.suburbs*.35,f=3,p=16):o.tier==="city"?(u=4,d=t.townHouses*4,f=2,p=7):(d=t.townHouses,p=3.2,f=1);let y=0;for(let A=0;A<u*4&&y<u;A++){let M=Math.sqrt(-2*Math.log(1-r()*.999))*f*.55*l,I=r()*6.283,C=c+Math.cos(I)*M,w=h+Math.sin(I)*M;if(!this._land(C,w))continue;let x=this.T.heightAt(C,w),T=Math.exp(-(M*M)/(2*(f*l)**2)),R=t.towerHeightKm*l*(.25+.75*T)*(.45+r()*.75),L=(.45+r()*.5)*l;n.push({x:C,y:x-.05,z:w,sx:L,sy:R,sz:L*(.7+r()*.6),rot:r()*.3,color:a(EM)}),y++}y=0;let g=r()*.8,m=Math.cos(g),v=Math.sin(g),_=1.35*l,b=new Set;for(let A=0;A<d*4&&y<d;A++){let M=Math.sqrt(r())*p*l,I=r()*6.283,C=Math.round(Math.cos(I)*M/_),w=Math.round(Math.sin(I)*M/_);if(Math.hypot(C,w)*_<f*l*.6&&u>0||b.has(C+","+w))continue;b.add(C+","+w);let x=c+(C*m-w*v)*_,T=h+(C*v+w*m)*_;if(!this._land(x,T))continue;let R=this.T.heightAt(x,T),L=(.55+r()*.4)*l*(o.tier==="town"?.8:1);t.roofs?s.push({x,y:R-.05,z:T,sx:L*.9,sy:L*(.8+r()*.4),sz:L*.9,rot:-g+(r()<.3?1.57:0),color:a(t.roofColours||Lu)}):n.push({x,y:R-.05,z:T,sx:L,sy:(.25+r()*.45)*l,sz:L*(.6+r()*.5),rot:-g,color:a(Lu)}),y++}}if(t.hamlets>0){let o=this.T,c=o.G,h=o.weights,u=o.N,d=0;for(let f=0;f<t.hamlets*40&&d<t.hamlets;f++){let p=Math.floor(r()*u);if(c.mask[p]<200||o.lakeType[p])continue;let y=p*8,g=h[y+Ze.farm]*1+h[y+Ze.bush]*.45+h[y+Ze.coast]*.6+h[y+Ze.tropical]*.25+h[y+Ze.scrub]*.25+h[y+Ze.desert]*.03+h[y+Ze.alpine]*.15;if(r()>g)continue;let m=1+Math.floor(r()*(r()<.3?6:3)),v=r()*6.28;for(let _=0;_<m;_++){let b=o.X[p]+(r()-.5)*2.4*l,A=o.Z[p]+(r()-.5)*2.4*l;if(!this._land(b,A))continue;let M=(.55+r()*.35)*l*1.15;s.push({x:b,y:o.heightAt(b,A)-.05,z:A,sx:M,sy:M*(.8+r()*.4),sz:M,rot:v+(r()<.5?0:1.57),color:a(t.roofColours||Lu)})}d++}}this.count=n.length+s.length,n.length&&this.sets.push(Ds(this.group,this.geo,this.mat,this.depth,n,this.fade,500)),s.length&&this.sets.push(Ds(this.group,this.house,this.houseMat,this.depth,s,this.fade,500))}update(e){for(let t of this.sets)t.update(e)}};var Rr=class{constructor(e,t,n,{stepKm:s=4,lift:r=.25,order:a=2}={}){this.T=t,this.lines=n,this.stepKm=s,this.lift=r,this.width={value:3},this.mat=new Wn({color:16777215,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.mat.onBeforeCompile=l=>{l.uniforms.uWidth=this.width,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; uniform float uWidth;`).replace("#include <begin_vertex>","vec3 transformed = position + vec3(aN.x, 0.0, aN.y) * aN.z * uWidth;")},this.mesh=new Tt(new Rt,this.mat),this.mesh.renderOrder=a,this.mesh.frustumCulled=!1,e.add(this.mesh)}rebuild(){let e=[],t=[],n=[];for(let r of this.lines){let a=[];for(let c=0;c<r.length-1;c++){let[h,u]=st(r[c][0],r[c][1]),[d,f]=st(r[c+1][0],r[c+1][1]),p=Math.hypot(d-h,f-u),y=Math.max(1,Math.ceil(p/this.stepKm));for(let g=0;g<y;g++)a.push([h+(d-h)*g/y,u+(f-u)*g/y])}let l=r[r.length-1];if(a.push(st(l[0],l[1])),a.length<2)continue;let o=e.length/3;for(let c=0;c<a.length;c++){let h=a[Math.max(0,c-1)],u=a[Math.min(a.length-1,c+1)],d=u[0]-h[0],f=u[1]-h[1],p=Math.hypot(d,f)||1;d/=p,f/=p;let y=Math.max(.05,this.T.heightAt(a[c][0],a[c][1]))+this.lift;for(let g of[-1,1])e.push(a[c][0],y,a[c][1]),t.push(-f,d,g);if(c>0){let g=o+(c-1)*2;n.push(g,g+1,g+2,g+1,g+3,g+2)}}}let s=new Rt;s.setAttribute("position",new lt(e,3)),s.setAttribute("aN",new lt(t,3)),s.setIndex(n),this.mesh.geometry.dispose(),this.mesh.geometry=s}set(e,t,n){this.mat.color.set(e),this.mat.opacity=t,this.width.value=n}};var fc=class{constructor(e,t,n,s){this.cam=e,this.dom=t,this.getS=n,this.bounds=s,this.target=new O(150,0,100),this.goal=this.target.clone(),this.dist=4200,this.goalDist=4200,this.yaw=0,this.goalYaw=0,this.tiltOffset=0,this.goalTilt=0,this.keys=new Set,this.ray=new ws,this.plane=new Ln(new O(0,1,0),0),this.mouse=new Me,this.mouseIn=!1,this.drag=null,this.onClick=null,this.touches=new Map,this.multi=null,this.gesture=null,this.hold={yaw:0,tilt:0,zoom:0},t.addEventListener("gesturestart",r=>{r.preventDefault(),this.gesture={dist:this.goalDist,yaw:this.goalYaw,rot:r.rotation||0}}),t.addEventListener("gesturechange",r=>{if(r.preventDefault(),!this.gesture)return;let a=this.getS().camera;this.goalDist=je.clamp(this.gesture.dist/Math.max(.2,r.scale),a.minDistKm,a.maxDistKm),a.trackpadRotate!==!1&&(this.goalYaw=this.gesture.yaw+je.degToRad((r.rotation||0)-this.gesture.rot))}),t.addEventListener("gestureend",r=>{r.preventDefault(),this.gesture=null}),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("pointerdown",r=>this._down(r)),window.addEventListener("pointermove",r=>this._move(r)),window.addEventListener("pointerup",r=>this._up(r)),t.addEventListener("wheel",r=>this._wheel(r),{passive:!1}),t.addEventListener("pointerenter",()=>this.mouseIn=!0),t.addEventListener("pointerleave",()=>this.mouseIn=!1),window.addEventListener("keydown",r=>{r.target instanceof HTMLInputElement||this.keys.add(r.key.toLowerCase())}),window.addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear())}_ndc(e){let t=this.dom.getBoundingClientRect();return new Me((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}_ground(e){this.ray.setFromCamera(e,this.cam);let t=new O;return this.ray.ray.intersectPlane(this.plane,t)?t:null}_down(e){if(e.pointerType==="touch"&&(this.touches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.touches.size>=2)){this.drag=null,this._startMulti();return}let t=this._ndc(e),n=e.button===2||e.button===1||e.shiftKey||e.altKey||e.ctrlKey||e.metaKey;this.drag={button:n?2:0,x:e.clientX,y:e.clientY,moved:0,start:this._ground(t),ndc:t,yaw:this.goalYaw,tilt:this.goalTilt},this.dom.setPointerCapture?.(e.pointerId)}_startMulti(){let[e,t]=[...this.touches.values()];this.multi={d:Math.hypot(e.x-t.x,e.y-t.y)||1,ang:Math.atan2(t.y-e.y,t.x-e.x),my:(e.y+t.y)/2,mx:(e.x+t.x)/2,dist:this.goalDist,yaw:this.goalYaw,tilt:this.goalTilt,start:this._ground(this._ndcXY((e.x+t.x)/2,(e.y+t.y)/2))}}_ndcXY(e,t){return this._ndc({clientX:e,clientY:t})}_moveMulti(){let e=this.getS().camera,t=this.multi,[n,s]=[...this.touches.values()],r=Math.hypot(n.x-s.x,n.y-s.y)||1,a=Math.atan2(s.y-n.y,s.x-n.x),l=(n.x+s.x)/2,o=(n.y+s.y)/2;this.goalDist=je.clamp(t.dist*(t.d/r),e.minDistKm,e.maxDistKm),this.goalYaw=t.yaw+(a-t.ang);let c=o-t.my;if(Math.abs(r-t.d)<40&&Math.abs(c)>30&&Math.abs(l-t.mx)<Math.abs(c)*.5)this.goalTilt=je.clamp(t.tilt+c*.003,-.6,.6);else if(t.start){let h=this._ground(this._ndcXY(l,o));if(h){let u=t.start.clone().sub(h);u.y=0,this.goal.add(u),this.target.add(u),this._clamp(),this._place()}}}_move(e){if(e.pointerType==="touch"&&this.touches.has(e.pointerId)&&(this.touches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.multi&&this.touches.size>=2)){this._moveMulti();return}let t=this._ndc(e);if(this.mouse.copy(t),!this.drag)return;let n=this.drag;if(n.moved=Math.max(n.moved,Math.hypot(e.clientX-n.x,e.clientY-n.y)),n.button===0&&n.start){let s=this._ground(t);if(s){let r=n.start.clone().sub(s);r.y=0,this.goal.add(r),this.target.add(r),this._clamp(),this._place()}}else(n.button===2||n.button===1)&&(this.goalYaw=n.yaw-(e.clientX-n.x)*.005,this.goalTilt=je.clamp(n.tilt+(e.clientY-n.y)*.003,-.6,.6))}_up(e){if(e.pointerType==="touch"&&(this.touches.delete(e.pointerId),this.multi)){this.touches.size<2&&(this.multi=null),this.drag=null;return}this.drag&&this.drag.moved<5&&this.drag.button===0&&this.onClick&&this.onClick(this._ndc(e)),this.drag=null}_isTrackpad(e){return e.deltaMode!==0?!1:e.deltaX!==0?!0:typeof e.wheelDeltaY=="number"&&e.wheelDeltaY!==0?e.wheelDeltaY!==-3*e.deltaY?!1:Math.abs(e.wheelDeltaY)%120!==0||Math.abs(e.deltaY)<40:Math.abs(e.deltaY)<40}_wheel(e){e.preventDefault();let t=this.getS().camera;if(!e.ctrlKey&&t.trackpadPan!==!1&&this._isTrackpad(e)){if(e.shiftKey||e.altKey){this.goalYaw-=e.deltaX*.004,this.goalTilt=je.clamp(this.goalTilt+e.deltaY*.002,-.6,.6);return}let l=this.dist*.0011*t.panSpeed,o=Math.cos(this.yaw),c=Math.sin(this.yaw);this.goal.x+=(e.deltaX*o+e.deltaY*c)*l,this.goal.z+=(-e.deltaX*c+e.deltaY*o)*l,this._clamp();return}let n=e.ctrlKey?e.deltaY*4:e.deltaY,s=Math.exp(Math.sign(n)*Math.min(Math.abs(n),120)*.0018*t.zoomSpeed),r=this.goalDist;this.goalDist=je.clamp(this.goalDist*s,t.minDistKm,t.maxDistKm);let a=this._ground(this._ndc(e));if(a&&this.goalDist<r){let l=1-this.goalDist/r;this.goal.x+=(a.x-this.goal.x)*l*.9,this.goal.z+=(a.z-this.goal.z)*l*.9,this._clamp()}}_clamp(){let e=this.bounds,t=100;this.goal.x=je.clamp(this.goal.x,e.x0+t,e.x1-t),this.goal.z=je.clamp(this.goal.z,e.z0+t,e.z1-t)}flyTo(e,t,n,s=null){this.goal.set(e,0,t),this._clamp(),n&&(this.goalDist=n),s!==null&&(this.goalYaw=s)}nudge(e,t){let n=this.getS().camera;e==="yaw"?this.goalYaw+=t*Math.PI/8:e==="tilt"?this.goalTilt=je.clamp(this.goalTilt+t*.15,-.6,.6):e==="zoom"?this.goalDist=je.clamp(this.goalDist*(t>0?.7:1/.7),n.minDistKm,n.maxDistKm):e==="north"&&(this.goalYaw=Math.round(this.goalYaw/(Math.PI*2))*Math.PI*2,this.goalTilt=0)}snap(){this.target.copy(this.goal),this.dist=this.goalDist,this.yaw=this.goalYaw,this.tiltOffset=this.goalTilt,this._place()}tiltFor(e){let t=this.getS().camera,n=(Math.log(e)-Math.log(t.minDistKm))/(Math.log(t.maxDistKm)-Math.log(t.minDistKm)),s=je.lerp(t.tiltNearDeg,t.tiltFarDeg,je.clamp(n,0,1)**.8);return je.clamp(je.degToRad(s)+this.tiltOffset,.25,1.5)}update(e){let t=this.getS().camera,n=this.dist*.9*t.panSpeed*e,s=0,r=0;if((this.keys.has("w")||this.keys.has("arrowup"))&&(r-=1),(this.keys.has("s")||this.keys.has("arrowdown"))&&(r+=1),(this.keys.has("a")||this.keys.has("arrowleft"))&&(s-=1),(this.keys.has("d")||this.keys.has("arrowright"))&&(s+=1),t.edgeScroll&&this.mouseIn&&!this.drag&&(this.mouse.x>.96&&(s+=1),this.mouse.x<-.96&&(s-=1),this.mouse.y>.94&&(r-=1),this.mouse.y<-.94&&(r+=1)),s||r){let l=Math.cos(this.yaw),o=Math.sin(this.yaw);this.goal.x+=(s*l+r*o)*n,this.goal.z+=(-s*o+r*l)*n,this._clamp()}this.hold.yaw&&(this.goalYaw+=this.hold.yaw*e*1.2),this.hold.tilt&&(this.goalTilt=je.clamp(this.goalTilt+this.hold.tilt*e*.8,-.6,.6)),this.hold.zoom&&(this.goalDist=je.clamp(this.goalDist*(1-this.hold.zoom*e*1.5),t.minDistKm,t.maxDistKm)),this.keys.has("q")&&(this.goalYaw+=e*1.2),this.keys.has("e")&&(this.goalYaw-=e*1.2),this.keys.has("r")&&(this.goalTilt=Math.min(.6,this.goalTilt+e*.8)),this.keys.has("f")&&(this.goalTilt=Math.max(-.6,this.goalTilt-e*.8)),(this.keys.has("=")||this.keys.has("+"))&&(this.goalDist=Math.max(t.minDistKm,this.goalDist*(1-e*1.5))),this.keys.has("-")&&(this.goalDist=Math.min(t.maxDistKm,this.goalDist*(1+e*1.5)));let a=1-Math.pow(t.smoothing,e*10);this.drag&&this.drag.button===0||this.target.lerp(this.goal,a),this.dist+=(this.goalDist-this.dist)*a,this.yaw+=(this.goalYaw-this.yaw)*a,this.tiltOffset+=(this.goalTilt-this.tiltOffset)*a,this._place()}_place(){let e=this.getS().camera,t=this.tiltFor(this.dist),n=this.cam,s=Math.sin(t)*this.dist,r=Math.cos(t)*this.dist;n.position.set(this.target.x+Math.sin(this.yaw)*r,this.target.y+s,this.target.z+Math.cos(this.yaw)*r),n.lookAt(this.target),n.fov=e.fovDeg,n.near=Math.max(.5,this.dist*.02),n.far=this.dist*6+4e3,n.updateProjectionMatrix()}};var AM=["January","February","March","April","May","June","July","August","September","October","November","December"];function Wp(i){let e=((Math.floor(i)-1)%12+12)%12;return["Summer","Summer","Autumn","Autumn","Autumn","Winter","Winter","Winter","Spring","Spring","Spring","Summer"][e]}function Xp(i){return AM[((Math.floor(i)-1)%12+12)%12]}function RM(i,e,t=-27){let n=(i-1)*30.44+15,s=je.degToRad(-23.44*Math.cos(2*Math.PI*(n+10)/365)),r=je.degToRad(t),a=je.degToRad((e-12)*15),l=-Math.cos(s)*Math.sin(a),o=Math.sin(s)*Math.cos(r)-Math.cos(s)*Math.sin(r)*Math.cos(a),c=Math.sin(s)*Math.sin(r)+Math.cos(s)*Math.cos(r)*Math.cos(a);return new O(l,c,-o).normalize()}var pc=class{constructor(e,t){this.scene=e,this.renderer=t,this.sun=new yr(16777215,3),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.6,e.add(this.sun,this.sun.target),this.hemi=new Ma(12572927,9071178,1),e.add(this.hemi),this.fill=new yr(10467032,0),e.add(this.fill,this.fill.target),e.fog=new aa(10275048,5e3,12e3),e.background=new ge(928338),this.night=0}update(e,t,n,s){let r=e.lighting,a=RM(r.month,r.timeOfDay),l=a.y,o=qt(-.08,.18,l);this.night=(1-qt(-.12,.08,l))*r.nightDarkness/.75;let c=1-qt(0,.5,l),h=new ge(1,1,1).lerp(new ge(1,.62,.35),c*r.sunWarmth+.1*r.sunWarmth),u=new ge(.45,.55,.85),d=a.clone(),f=r.sunIntensity*o,p=h;o<.05&&(d=new O(-.3,.8,.4).normalize(),f=.9*(1-r.nightDarkness*.6),p=u),this.sun.color.copy(p),this.sun.intensity=f;let y=Math.max(s*2,1500);this.sun.position.copy(n).addScaledVector(d,y),this.sun.target.position.copy(n);let g=this.sun.shadow.camera,m=Math.min(s*1.1,1400);g.left=-m,g.right=m,g.top=m,g.bottom=-m,g.near=1,g.far=y*2.5,g.updateProjectionMatrix();let v=1-o,_=new ge(e.palette.hemiSky||"#cfe6ff"),b=new ge(1714256),A=r.ambient*(.5+.5*o)*(1-.5*v*r.nightDarkness);this.hemi.color.copy(_).lerp(b,v),this.hemi.groundColor.set(e.palette.hemiGround||"#8a6a4a").lerp(new ge(1052696),v),this.hemi.intensity=A;let I=new ge(e.palette.oceanDeep).lerp(new ge(12572911),.55).lerp(new ge(e.palette.fog||"#bfd8ef"),r.fogTint||0).lerp(new ge(462110),v*.9);c>.4&&o>.1&&I.lerp(new ge(14721136),(c-.4)*.35*r.sunWarmth),this.scene.fog.color.copy(I);let C=r.fogDensity;this.scene.fog.near=s*(2.2-C*1.2),this.scene.fog.far=s*(5.5-C*2.5)+800,this.scene.background.copy(I),this.renderer.toneMappingExposure=r.exposure,this.fill.intensity=(r.fill||0)*o,this.fill.position.copy(n).add(new O(-d.x,.6,-d.z).multiplyScalar(y)),this.fill.target.position.copy(n);let w=t.uniforms;return w.uSunDir.value.copy(d),w.uSunCol.value.copy(p).multiplyScalar(f/3),w.uAmb.value.copy(this.hemi.color).multiplyScalar(A*.55),w.uFogCol.value.copy(I),w.uFogNear.value=this.scene.fog.near,w.uFogFar.value=this.scene.fog.far,this.renderer.shadowMap.enabled=r.shadows,this.sun.castShadow=r.shadows&&o>.05,{day:o,night:this.night,dir:a}}};var Yp={"biomes.desertMaxRain":[0,.6,.005],"biomes.scrubMaxRain":[0,.8,.005],"biomes.bushMinRain":[.2,1,.005],"biomes.tropicLatitude":[-26,-12,.1],"biomes.alpineStartM":[400,2e3,10],"biomes.coastWidthKm":[0,60,1],"biomes.softness":[.005,.2,.005],"biomes.zoneNoise":[0,.25,.005],"biomes.colourVariation":[0,.3,.005],"biomes.patchwork":[0,1,.01],"biomes.patchSizeKm":[1,40,.5],"biomes.duneStreaks":[0,2,.05],"terrain.elevationExaggeration":[1,80,.5],"terrain.landLift":[0,2,.05],"terrain.seabedScale":[0,3,.05],"terrain.regionSpacingKm":[120,800,10],"terrain.grooveKm":[0,30,.5],"terrain.grooveDepth":[0,3,.05],"terrain.grooveDark":[0,1,.01],"biomes.landSat":[0,1.5,.01],"biomes.landDim":[.5,1.3,.01],"biomes.grain":[0,.4,.005],"borders.roadWidth":[0,5,.05],"rocks.peaks":[0,600,1],"rocks.peakMinM":[200,1800,10],"rocks.peakSpacingKm":[5,150,1],"rocks.peakScale":[.2,4,.05],"cities.hamlets":[0,8e3,50],"ocean.caustics":[0,2,.01],"ocean.glitter":[0,2,.01],"lighting.fogTint":[0,1,.01],"lighting.fill":[0,2,.01],"terrain.roughness":[0,1,.01],"terrain.stateWash":[0,.6,.01],"terrain.borderTint":[0,1,.01],"terrain.borderBandKm":[0,200,1],"borders.width":[0,15,.1],"borders.opacity":[0,1,.01],"borders.riverWidth":[0,8,.1],"borders.riverMaxRank":[0,13,1],"trees.density":[0,3,.05],"trees.maxCount":[0,25e4,1e3],"trees.scale":[.2,4,.05],"trees.fadeStartKm":[50,3e3,10],"trees.fadeEndKm":[100,4e3,10],"trees.clumping":[0,1,.01],"rocks.density":[0,4,.05],"rocks.scale":[.2,4,.05],"cities.scale":[.3,3,.05],"cities.metroTowers":[0,300,1],"cities.brisbaneTowers":[0,300,1],"cities.capitalTowers":[0,150,1],"cities.suburbs":[0,2e3,10],"cities.towerHeightKm":[.5,20,.1],"cities.townHouses":[0,60,1],"cities.windowGlow":[0,3,.05],"cities.fadeStartKm":[50,4e3,10],"cities.fadeEndKm":[100,5e3,10],"landmarks.uluruScale":[1,10,.1],"markers.scale":[.2,3,.05],"markers.pulse":[0,3,.05],"ocean.waveStrength":[0,2,.01],"ocean.waveSpeed":[0,4,.05],"ocean.foamWidthKm":[0,40,.5],"ocean.shine":[0,2,.01],"ocean.depthFalloffM":[100,6e3,50],"ocean.reefs":[0,1,.01],"ocean.foamLines":[0,2,.01],"ocean.whitecaps":[0,2,.01],"ocean.currents":[0,2,.01],"ocean.reflection":[0,2,.01],"ocean.reefShimmer":[0,2,.01],"ocean.shelfLine":[0,2,.01],"ocean.moonPath":[0,2,.01],"ocean.edgeFadeKm":[0,1200,10],"lighting.timeOfDay":[0,24,.05],"lighting.month":[1,12.99,.01],"lighting.hoursPerSecond":[0,6,.05],"lighting.monthsPerMinute":[0,12,.1],"lighting.sunIntensity":[0,8,.05],"lighting.ambient":[0,4,.05],"lighting.sunWarmth":[0,1,.01],"lighting.exposure":[.2,3,.01],"lighting.fogDensity":[0,1,.01],"lighting.nightDarkness":[0,1,.01],"terrain.reliefShade":[0,3,.05],"terrain.reliefFar":[0,20,.5],"terrain.rockTexture":[0,1.5,.05],"terrain.mottle":[0,.5,.01],"terrain.territoryLinePx":[0,6,.1],"terrain.territoryLineDark":[0,1,.01],"terrain.stateLinePx":[0,8,.1],"terrain.stateLineAlpha":[0,1,.01],"terrain.stateLineHalo":[0,.5,.01],"camera.minDistKm":[10,500,1],"camera.maxDistKm":[1e3,9e3,10],"camera.tiltNearDeg":[15,89,.5],"camera.tiltFarDeg":[15,89,.5],"camera.fovDeg":[15,80,.5],"camera.panSpeed":[.1,4,.05],"camera.zoomSpeed":[.1,4,.05],"camera.smoothing":[.01,.8,.01],"labels.stateFadeKm":[100,5e3,10],"labels.cityFadeKm":[100,5e3,10],"rocks.ridgePeaks":[0,3e3,10],"rocks.ridgeMinM":[0,1500,10],"rocks.ridgeProminenceM":[20,800,5],"rocks.ridgeSpacingKm":[4,80,1],"rocks.ridgeScale":[.2,3,.05],"rocks.rangeIconScale":[.2,3,.05],"cities.heroSkyline.size":[.2,3,.05],"cities.heroSkyline.growth":[0,2,.05],"landmarks.heroScale":[0,3,.05],"landmarks.heroGrowth":[0,2,.05],"landmarks.farFadeKm":[500,8e3,50],"landmarks.rockClusters":[0,32,1],"landmarks.rockClusterSize":[.3,2,.05],"rural.paddocks":[0,6e3,25],"rural.stationCount":[0,800,5],"rural.stationSpacingKm":[10,200,1],"rural.scale":[.3,3,.05],"rural.animalScale":[.3,4,.05],"rural.fadeStartKm":[50,2e3,10],"rural.fadeEndKm":[100,3e3,10],"outback.lakeShimmer":[0,3,.05],"outback.saltPink":[0,1,.01],"outback.billabongs":[0,3e3,10],"outback.dunes":[0,6e3,50],"outback.termites":[0,6e3,50],"outback.boabs":[0,3e3,25],"outback.mesas":[0,1500,10],"outback.camels":[0,600,5],"outback.bores":[0,1500,10],"outback.scale":[.3,3,.05],"outback.growth":[0,2,.05],"outback.fadeScale":[.3,3,.05],"quality.maxPixelRatio":[.5,3,.05],"quality.shadowMapSize":[512,4096,512],"transport.highwayWidth":[0,4,.05],"transport.highwayOpacity":[0,1,.01],"transport.railWidth":[0,4,.05],"transport.railOpacity":[0,1,.01],"transport.highwayMinZoom":[.05,1,.01],"transport.railMinZoom":[.05,1,.01],"transport.detailStartKm":[20,1500,10],"transport.detailEndKm":[40,2500,10],"transport.trains":[0,150,1],"transport.trainSpeed":[0,5,.05],"transport.trainScale":[.2,4,.05],"transport.trainLength":[.2,2,.05],"transport.cars":[0,1500,10],"transport.carSpeed":[0,5,.05],"transport.carScale":[.2,4,.05],"transport.zoomRefKm":[20,1e3,5],"transport.zoomScale":[0,1.2,.01],"transport.speedZoom":[0,1.5,.01],"transport.fadeStartKm":[100,8e3,50],"transport.fadeEndKm":[200,9e3,50],"transport.headlights":[0,3,.05],"transport.minorFade":[0,1,.01],"transport.cityTraffic":[0,.9,.01],"transport.suburbanTrains":[0,60,1]};var Oa=1.4,CM=2.1,_n=(i,e,t,n=0,s=0,r=0)=>new Gt(i,e,t).translate(n,s+e/2,r),PM=(i,e,t,n,s=0,r=0,a=0)=>new ot(i,e,t,n).translate(s,r+t/2,a);function mc(i,e,t,n,s,r){let a=n?r()<.5?"#6a4630":r()<.5?"#2e2824":"#8a5a3a":"#ece6d6",l=n?a:"#3a342e",o=(n?.34:.24)*s,c=(n?.16:.13)*s,h=(n?.15:.14)*s,u=Math.cos(t),d=Math.sin(t);return[z(_n(o,c,h,0,c*.55).rotateY(t).translate(i,0,e),a),z(_n(o*.32,c*.7,h*.7,0,c*1).rotateY(t).translate(i+u*o*.6,0,e-d*o*.6),l)]}function IM(i){let e=dt(3),t=[],n=3,s=2.2,r=.05,a=.14,l="#e8dcc0",o="#7a5a3a";for(let c of[-s/2,s/2])t.push(z(_n(2*n,r,r,0,a,c),l));for(let c of[-n,0,n])t.push(z(_n(r,r,s,c,a,0),l));for(let c of[-n,0,n])for(let h of[-s/2,s/2])t.push(z(_n(.07,a+.06,.07,c,-.04,h),o));for(let c=0;c<4;c++)t.push(...mc(-n/2+(e()-.5)*n*.75,(e()-.5)*s*.75,e()*6.28,!1,i,e));t.push(z(_n(.35,.06,.1,-n*.2,0,-s*.3),"#8a8f96"));for(let c=0;c<3;c++)t.push(...mc(n/2+(e()-.5)*n*.75,(e()-.5)*s*.75,e()*6.28,!0,i,e));for(let c=0;c<2;c++)t.push(z(new ot(.11,.11,.14,7).rotateZ(Math.PI/2).rotateY(e()*3).translate(n*.7+c*.28,.1,s*.3),"#d9b860"));return Ve(t)}function DM(i){let e=dt(77),t=[];t.push(z(_n(.9,.32,.65,0,-.04),"#ece2c8")),t.push(z(new mt(.72,.32,4).rotateY(Math.PI/4).scale(1.05,1,.8).translate(0,.44,0),"#4f6a52")),t.push(z(_n(1.15,.03,.9,0,.26),"#6f8a6e")),t.push(z(_n(1,.35,.6,1.5,-.04,.5),"#b5785a")),t.push(z(new ot(.36,.36,1.02,3).rotateZ(Math.PI/2).scale(1,.45,.95).translate(1.5,.39,.5),"#c9ccce")),t.push(z(new ot(.03,.12,1.3,4).translate(-1.2,.6,-.9),"#8a8f96")),t.push(z(new ot(.28,.28,.03,12).rotateX(Math.PI/2).translate(-1.2,1.3,-.86),"#d9d2c4")),t.push(z(_n(.32,.12,.02,-1.38,1.24,-.94),"#a03a2a")),t.push(z(_n(.32,.25,.32,-.55,-.04,1),"#7a5a3a")),t.push(z(PM(.22,.22,.3,10,-.55,.21,1),"#c9ccce")),t.push(z(_n(.45,.06,.12,-1,-.02,-.5),"#8a8f96"));let n=.65,s=2,r=-1.3;for(let a=0;a<8;a++){let l=a/8*Math.PI*2,o=2*n*Math.sin(Math.PI/8);t.push(z(_n(o,.045,.04,0,.12).rotateY(-l-Math.PI/2-Math.PI/8).translate(s+Math.cos(l+Math.PI/8)*n*.92,0,r+Math.sin(l+Math.PI/8)*n*.92),"#9a7a56")),t.push(z(_n(.06,.22,.06,s+Math.cos(l)*n,-.04,r+Math.sin(l)*n),"#6a5238"))}for(let a=0;a<3;a++)t.push(...mc(s+(e()-.5)*.6,r+(e()-.5)*.6,e()*6.28,!0,i,e));for(let a=0;a<8;a++){let l=e()*6.28,o=2.4+e()*1.8;t.push(...mc(Math.cos(l)*o,Math.sin(l)*o,e()*6.28,!0,i,e))}return Ve(t)}function ku(i,e,t,n,s,r,a,l=!0){let o=new Map;for(let f of s){let p=Math.floor(f.x/a)+","+Math.floor(f.z/a);o.has(p)||o.set(p,[]),o.get(p).push(f)}let c=new Et,h=new O,u=new O,d=[];for(let[,f]of o){let p=new Si(e,t,f.length),y=0,g=0;f.forEach((m,v)=>{h.set(m.s,m.s,m.s),u.set(m.x,m.y,m.z),c.compose(u,m.q,h),p.setMatrixAt(v,c),p.setColorAt(v,m.color),y+=m.x,g+=m.z}),p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.computeBoundingSphere(),p.castShadow=l,p.receiveShadow=!0,p.customDepthMaterial=n,p.userData.center=new O(y/f.length,0,g/f.length),p.userData.radius=p.boundingSphere.radius,i.add(p),d.push(p)}return{meshes:d,update(f){for(let p of d)p.visible=p.userData.center.distanceTo(f)-p.userData.radius<r.value.y},dispose(){for(let f of d)i.remove(f),f.dispose()}}}var gc=class{constructor(e,t){this.scene=e,this.T=t,this.group=new Bt,e.add(this.group),this.fade={value:new Me(260,520)},this.mat=Ji(new kt({vertexColors:!0,roughness:.9,flatShading:!0}),this.fade),this.depth=Qi(this.fade),this.sets=[],this.geos=[],this.counts={paddocks:0,stations:0},this.tris=0}_frame(e,t,n,s){let r=this.T,a=1.5,l=(r.heightAt(e+a,t)-r.heightAt(e-a,t))/(2*a),o=(r.heightAt(e,t+a)-r.heightAt(e,t-a))/(2*a);if(Math.hypot(l,o)>s)return null;let c=new O(-l,1,-o).normalize();return new jt().setFromUnitVectors(new O(0,1,0),c).multiply(new jt().setFromAxisAngle(new O(0,1,0),n))}rebuild(e){for(let u of this.sets)u.dispose();this.sets=[];for(let u of this.geos)u.dispose();this.geos=[];let t=e.rural;if(this.counts={paddocks:0,stations:0},this.tris=0,!t)return;this.fade.value.set(t.fadeStartKm,t.fadeEndKm);let n=this.T,s=n.G,r=n.weights,a=n.N,l=dt(4242),o=t.animalScale,c=u=>u>=0&&s.mask[u]>215&&!n.lakeType[u]&&r[u*8+Ze.urban]<.15,h=(u,d,f)=>{d.length&&(this.geos.push(u),this.tris+=u.attributes.position.count/3*d.length,this.sets.push(ku(this.group,u,this.mat,this.depth,d,this.fade,450,f)))};if(t.pastures&&t.paddocks>0){let u=[],d=new Set;for(let f=0;f<t.paddocks*60&&u.length<t.paddocks;f++){let p=Math.floor(l()*a);if(!c(p))continue;let y=p*8,g=Math.min(1,Math.max(0,(-21-n.lat[p])/5)),m=(r[y+Ze.farm]*1+r[y+Ze.bush]*.12+r[y+Ze.coast]*.08)*(.15+.85*g);if(l()>m*m)continue;let v=1+Math.floor(l()*2),_=l()*.6-.3;for(let b=0;b<v;b++){let A=n.X[p]+(l()-.5)*5+b*2.6*Oa*Math.sin(_),M=n.Z[p]+(l()-.5)*5+b*2.6*Oa*Math.cos(_),I=Math.floor(A/(6.5*Oa))+","+Math.floor(M/(2.6*Oa));if(d.has(I)||!c(n.indexAt(A,M)))continue;let C=Oa*t.scale*(.85+l()*.3),w=this._frame(A,M,_+(l()<.5?Math.PI:0),.12);w&&(d.add(I),u.push({x:A,y:n.heightAt(A,M)-.02,z:M,s:C,q:w,color:new ge().setScalar(.9+l()*.15)}))}}this.paddockXZ=u.map(f=>[f.x,f.z]),h(IM(o),u,!1),this.counts.paddocks=u.length*2}if(t.stations&&t.stationCount>0){let u=[],d=t.stationSpacingKm;for(let f=0;f<t.stationCount*400&&u.length<t.stationCount;f++){let p=Math.floor(l()*a);if(!c(p))continue;let y=p*8,g=s.rain[p]/255,m=r[y+Ze.scrub]*1+r[y+Ze.desert]*.3*(g>.12?1:.2)+r[y+Ze.tropical]*.45*(1-g);if(l()>m)continue;let v=n.X[p]+(l()-.5)*4,_=n.Z[p]+(l()-.5)*4;if(u.some(A=>Math.hypot(A.x-v,A.z-_)<d))continue;let b=this._frame(v,_,l()*6.28,.1);b&&u.push({x:v,y:n.heightAt(v,_)-.02,z:_,s:CM*t.scale*(.9+l()*.2),q:b,color:new ge().setScalar(.92+l()*.12)})}h(DM(o),u,!0),this.stationXZ=u.map(f=>[f.x,f.z]),this.counts.stations=u.length}}update(e){for(let t of this.sets)t.update(e)}};var ts=(i,e,t,n=0,s=0,r=0)=>new Gt(i,e,t).translate(n,s+e/2,r),ks=(i,e,t,n,s=0,r=0,a=0)=>new ot(i,e,t,n).translate(s,r+t/2,a);function LM(i,e,t){let n=r=>{r.uniforms.uCamPos=Pi,r.uniforms.uFade=e,r.uniforms.uGrow=t,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uCamPos; uniform vec2 uFade; uniform vec2 uGrow;`).replace("#include <begin_vertex>",`
        vec4 _io = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float _d = distance(_io.xyz, uCamPos);
        float _f = (1.0 - smoothstep(uFade.x, uFade.y, _d)) * clamp(_d / uGrow.x, 1.0, uGrow.y);
        vec3 transformed = position * _f;`)};i.onBeforeCompile=n;let s=new ni({depthPacking:Ki});return s.onBeforeCompile=n,{mat:i,depth:s}}function kM(){let i=dt(51),e=[];for(let t=0;t<3;t++){let n=(t-1)*2.4,s=3.6+i()*1.6,r=new gr(1,1).scale(s,.26,.9).rotateY((i()-.5)*.2).translate((i()-.5)*1.5,-.05,n);e.push(z(r,(a,l,o)=>l>.12?"#c28a5e":o>n?"#b98055":"#a8704c"));for(let a=0;a<3;a++){let l=(i()-.5)*s*1.4,o=n+1.2+(i()-.5)*.5,c=.2+i()*.12;e.push(z(new mt(c,c*.6,5).translate(l,c*.25,o),a%2?"#9c9c66":"#a8a26c"))}}return Ve(e)}function NM(){let i=dt(52),e=[];for(let t=0;t<6;t++){let n=i()*6.28,s=Math.sqrt(i())*1.4,r=.22+i()*.3,a=.07+i()*.05,l=new mt(a,r,5).translate(0,r/2,0).scale(1,1,t%3?1:.45);e.push(z(l.rotateY(i()*3).translate(Math.cos(n)*s,-.03,Math.sin(n)*s),t%2?"#b07a52":"#a26e4a"))}return Ve(e)}function FM(){let i=dt(53),e=[];for(let t=0;t<3;t++){let n=(i()-.5)*2.4,s=(i()-.5)*2.4,r=2.2+i()*1.2;e.push(z(ks(.05,.09,r*.45,5,n,0,s),"#5d4c3e")),e.push(z(new mt(.38,r*.75,6).translate(n,r*.62,s),t%2?"#5f6f55":"#566650"))}return Ve(e)}function UM(){let i=new Ei([[.28,0],[.42,.35],[.4,.8],[.22,1.2],[.12,1.4],[0,1.42]].map(([t,n])=>new Me(t,n)),7),e=[z(i.translate(0,-.05,0),"#9a8f80")];for(let t=0;t<4;t++){let n=t/4*6.28+.4;e.push(z(new ot(.03,.06,.55,4).translate(0,.27,0).rotateZ(.7).rotateY(n).translate(0,1.25,0),"#8a8072")),e.push(z(new zt(.2,0).scale(1.2,.6,1.2).translate(Math.cos(n)*.4,1.6,-Math.sin(n)*.4),"#7d8a55"))}return Ve(e)}function BM(){let i=["#7e4a35","#a65c40","#c9a07a","#a65c40","#b5704c"];return Ve([Yt(1.5,1.1,.95,61,i,"#a8714e"),Yt(.75,.6,.8,62,i,"#a8714e").translate(2.3,0,.8),Yt(.45,.42,.9,63,i,"#9e6848").translate(-1.9,0,-1)])}function Ga(i,e,t){let n=Math.cos(t),s=Math.sin(t),r=(h,u)=>[i+n*h+s*u,e-s*h+n*u],[a,l]=r(.16,0),[o,c]=r(-.22,0);return[z(ts(.26,.12,.1,0,0,0).rotateZ(.5).rotateY(t).translate(i,.12,e),"#a07a5a"),z(ts(.09,.08,.06,0,0,0).rotateY(t).translate(a,.34,l),"#a07a5a"),z(new mt(.035,.28,3).rotateZ(1.3).rotateY(t).translate(o,.08,c),"#8f6c50")]}function $p(i,e,t){return[z(new gr(.12,0).scale(1.3,.85,1).rotateY(t).translate(i,.24,e),"#5a4e44"),z(ks(.02,.025,.2,4,i+Math.cos(t)*.11,.26,e-Math.sin(t)*.11),"#4a4038"),z(ks(.015,.015,.16,3,i,0,e),"#6a5a4a")]}function OM(){let i=dt(54),e=[];for(let t=0;t<4;t++)e.push(...Ga((i()-.5)*1.6,(i()-.5)*1.2,i()*6.28));for(let t=0;t<2;t++)e.push(...$p(1.6+(i()-.5)*.6,.8+(i()-.5)*.5,i()*6.28));return Ve(e)}function GM(){let i=[];for(let e=0;e<3;e++){let t=e*.55;i.push(z(ts(.36,.14,.13,t,.2),"#b99a70"),z(new Qt(.09,6,3,0,6.3,0,1.6).translate(t,.34,0),"#ad8e66")),i.push(z(new ot(.03,.04,.22,4).rotateZ(-.6).translate(t+.22,.38,0),"#b99a70"),z(ts(.1,.06,.06,t+.3,.47),"#b99a70"));for(let[n,s]of[[-.12,-.04],[.12,-.04],[-.12,.04],[.12,.04]])i.push(z(ts(.03,.2,.03,t+n,0,s),"#a08460"))}return Ve(i)}function zM(){return Ve([z(ks(.5,.55,.04,10,.5,-.03,.3),"#7d9a5a"),z(ks(.25,.25,.05,10,.5,-.01,.3),"#5b8e98"),z(new ot(.02,.07,.75,4).translate(0,.35,0),"#8a8f96"),z(new ot(.17,.17,.02,10).rotateX(Math.PI/2).translate(0,.74,.04),"#d9d2c4"),z(ts(.2,.07,.015,-.12,.7,-.02),"#a03a2a"),z(ks(.12,.12,.16,8,-.35,.12,.25),"#c9ccce"),z(ts(.16,.12,.16,-.35,0,.25),"#7a5a3a"),z(ts(.3,.04,.07,.25,-.01,-.25),"#8a8f96")])}var qp=(i,e,t=0,n=0)=>i.map(s=>s.scale(e,e,e).translate(t,0,n));function HM(i){let e=[kM()],t=FM().scale(.8,.8,.8);return e.push(t.translate(1.8,0,3.4)),i&&e.push(...qp([...Ga(0,0,.5),...Ga(.35,.25,.9)],1.6,-2.2,-3.4)),Ve(e)}function VM(i){let e=[NM()];return i&&e.push(...qp([...Ga(0,0,1.2),...Ga(.3,.3,2),...$p(.9,-.2,.3)],2,2.2,.8)),Ve(e)}function WM(i){let e=[zM()];return i&&e.push(OM().translate(1.8,0,-1.6)),Ve(e)}function XM(){let i=dt(55),e=[z(ks(1,1.08,.05,12,0,-.04),"#7d9a5a"),z(new ot(.62,.62,.05,12).scale(1.25,1,.8).translate(0,-.005,0),"#5b8e98")];for(let t=0;t<4;t++){let n=i()*6.28;e.push(z(new zt(.14+i()*.08,0).translate(Math.cos(n)*.85,.08,Math.sin(n)*.7),"#5f7a45"))}return Ve(e)}var YM=[[145.93,-37.2,7,2.6,35,!1],[149.105,-35.282,4.5,1.1,18,!1],[147.1,-36.11,11,2.6,8,!1],[148.62,-36.41,4,1.8,70,!1],[146.17,-42.05,1.6,6.5,12,!1],[145.63,-41.65,1.4,4.5,30,!1],[128.75,-16.25,7,12,25,!1],[136.4,-31.15,6,4.5,0,!0]],yc=class{constructor(e,t){this.scene=e,this.T=t,this.group=new Bt,e.add(this.group),this.sets=[],this.geos=[],this.lakeMeshes=[],this.counts={},this.tris=0,this.uTime={value:0},this.uShimmer={value:1},this.fresh=new kt({vertexColors:!0,roughness:.25,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.fresh.onBeforeCompile=n=>{n.uniforms.uTime=this.uTime,n.uniforms.uShimmer=this.uShimmer,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vLW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLW; uniform float uTime; uniform float uShimmer;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          {
            float near = 1.0 - smoothstep(700.0, 2200.0, distance(vLW, cameraPosition));
            float g = sin(vLW.x * 1.9 + uTime * 1.3) * sin(vLW.z * 1.6 - uTime * 1.1) + 0.6 * sin((vLW.x + vLW.z) * 3.1 + uTime * 2.1);
            totalEmissiveRadiance += vec3(0.85, 0.9, 0.9) * smoothstep(1.05, 1.5, g) * 0.35 * uShimmer * near;
          }`)},this.salt=new kt({vertexColors:!0,color:13814460,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}_frame(e,t,n,s=.25){let r=this.T,a=1.5,l=(r.heightAt(e+a,t)-r.heightAt(e-a,t))/(2*a),o=(r.heightAt(e,t+a)-r.heightAt(e,t-a))/(2*a);if(Math.hypot(l,o)>s)return null;let c=new O(0,1,0);return new jt().setFromUnitVectors(c,new O(-l,1,-o).normalize()).multiply(new jt().setFromAxisAngle(c,n))}_clearLakes(){for(let e of this.lakeMeshes)this.group.remove(e),e.geometry.dispose();this.lakeMeshes=[]}_lakes(e){let t=this.T,n=t.G,s=n.nx,r=n.ny,a=t.Y,l=e.outback,o={f:[],s:[]},c={f:[],s:[]},h=new ge("#4f8a94"),u=new ge("#78a49c"),d=new ge("#ddd5c6"),f=new ge("#c99a92"),p=new ge("#d3c3a2"),y=new ge,g=l.saltPink??.5,m=(v,_,b,A,M)=>{if(o[v].push(t.X[_],b,t.Z[_]),M){let I=Yn(t.lon[_]*1.4+3,t.lat[_]*1.4,3),C=Yn(t.lon[_]*6+9,t.lat[_]*6,2);y.copy(d).lerp(f,Math.max(0,Math.min(1,(I+.1)*2.5))*Math.min(1,g*1.6)).multiplyScalar(.95+C*.06),A&&y.lerp(p,.6)}else y.copy(A?u:h);c[v].push(y.r,y.g,y.b)};for(let v=0;v<r-1;v++)for(let _=0;_<s-1;_++){let b=[v*s+_,v*s+_+1,(v+1)*s+_,(v+1)*s+_+1],A=0,M=0,I=!1;for(let R of b)t.lakeType[R]&&(A++,M+=a[R],t.lakeType[R]===1&&(I=!0));if(!A)continue;M/=A;let C=I?"s":"f",w=I?.05:.04,x=b.map(R=>(t.lakeType[R]?a[R]:Math.min(a[R],M))+w),T=b.map(R=>!t.lakeType[R]);for(let R of[[0,2,1],[1,2,3]])for(let L of R)m(C,b[L],x[L],T[L],I)}for(let[v,_,b,A,M,I]of YM){let[C,w]=st(v,_),x=M*Math.PI/180,T=Math.cos(x),R=Math.sin(x),L=4,U=24,N=I?"s":"f",G=(W,F)=>{let J=W/L,ae=F/U*Math.PI*2,ce=Math.cos(ae)*b*J,ye=Math.sin(ae)*A*J,Ne=C+ce*T-ye*R,be=w+ce*R+ye*T;return[Ne,t.heightAt(Ne,be)+.12,be,W===L]};for(let W=0;W<L;W++)for(let F=0;F<U;F++){let J=[G(W,F),G(W+1,F),G(W,F+1),G(W+1,F+1)];for(let ae of[[0,2,1],[1,2,3]])for(let ce of ae){let ye=J[ce];o[N].push(ye[0],ye[1],ye[2]),I?(y.copy(d).lerp(f,.35*g),ye[3]&&y.lerp(p,.6)):y.copy(ye[3]?u:h),c[N].push(y.r,y.g,y.b)}}}for(let[v,_]of[["f",this.fresh],["s",this.salt]]){if(!o[v].length)continue;let b=new Rt;b.setAttribute("position",new lt(o[v],3)),b.setAttribute("color",new lt(c[v],3)),b.computeVertexNormals();let A=new Tt(b,_);A.receiveShadow=!0,A.renderOrder=1,this.group.add(A),this.lakeMeshes.push(A),this.tris+=o[v].length/9}}rebuild(e){for(let M of this.sets)M.dispose();this.sets=[];for(let M of this.geos)M.dispose();this.geos=[],this._clearLakes(),this.counts={},this.tris=0;let t=e.outback;if(!t)return;t.lakes&&this._lakes(e);let n=this.T,s=n.G,r=n.weights,a=n.N,l=dt(777),o=t.scale??1,c=t.fadeScale??1,h=t.growth??1,u=M=>M>=0&&s.mask[M]>215&&!n.lakeType[M]&&r[M*8+Ze.urban]<.1,d=(M,I,C,w,x,T=!0)=>{if(this.counts[M]=C.length,!C.length){I.dispose();return}let R={value:new Me(w[0]*c,w[1]*c)},L={value:new Me(x[0],1+(x[1]-1)*h)},{mat:U,depth:N}=LM(new kt({vertexColors:!0,roughness:.9,flatShading:!0}),R,L);this.geos.push(I),this.tris+=I.attributes.position.count/3*C.length;let G=ku(this.group,I,U,N,C,R,1/0,T);G.update=W=>{for(let F of G.meshes)F.visible=W.y<R.value.y},this.sets.push(G)},f=(M,I,{spacing:C=0,size:w=[1,1],slope:x=.2,jitter:T=4,rot:R=null,cluster:L=1}={})=>{let U=[],N=new Map,G=Math.max(C,1),W=(F,J)=>{if(!C)return!0;let ae=Math.floor(F/G),ce=Math.floor(J/G);for(let ye=-1;ye<=1;ye++)for(let Ne=-1;Ne<=1;Ne++)for(let[be,oe]of N.get(ae+ye+","+(ce+Ne))||[])if(Math.hypot(be-F,oe-J)<C)return!1;return!0};for(let F=0;F<M*80&&U.length<M;F++){let J=Math.floor(l()*a);if(u(J)&&!(l()>I(J)))for(let ae=0;ae<L&&U.length<M;ae++){let ce=n.X[J]+(l()-.5)*T*(ae?3:1),ye=n.Z[J]+(l()-.5)*T*(ae?3:1);if(!u(n.indexAt(ce,ye))||!W(ce,ye))continue;let Ne=this._frame(ce,ye,R?R(ce,ye):l()*6.28,x);if(!Ne)continue;let be=n.heightAt(ce,ye);if(!(be<.3)&&(U.push({x:ce,y:be-.02,z:ye,s:o*(w[0]+l()*(w[1]-w[0])),q:Ne,color:new ge().setScalar(.9+l()*.16)}),C)){let oe=Math.floor(ce/G)+","+Math.floor(ye/G);N.has(oe)||N.set(oe,[]),N.get(oe).push([ce,ye])}}}return U},p=(M,I)=>r[M*8+I],y=M=>s.rain[M]/255,g=M=>n.lat[M],m=M=>n.lon[M],[v,_]=st(135,-26.5),b=(M,I)=>Math.atan2(-(M-v),-(I-_))+(l()-.5)*.25,A=t.animals!==!1;if(t.dunes>0&&d("dunes",HM(A),f(t.dunes,M=>p(M,Ze.desert)**2*(y(M)<.3?1:.3),{spacing:12,size:[1.1,1.5],rot:b}),[700,1300],[450,1.8],!1),t.termites>0&&d("termites",VM(A),f(t.termites,M=>(g(M)>-20.5?1:0)*(p(M,Ze.tropical)*.8+p(M,Ze.scrub)+p(M,Ze.desert)*.3),{spacing:6,size:[1,1.3],cluster:2}),[250,500],[1,1],!1),t.boabs>0&&d("boabs",UM(),f(t.boabs,M=>g(M)>-19.8&&m(M)>121.5&&m(M)<130.5?1:0,{spacing:4,size:[1.9,2.6],cluster:3,jitter:5}),[700,1400],[500,1.8]),t.mesas>0&&d("mesas",BM(),f(t.mesas,M=>(p(M,Ze.desert)+p(M,Ze.scrub)*.7)*(y(M)<.45?1:.1),{spacing:45,size:[1.2,2],slope:.3}),[2600,3600],[550,3.2]),t.camels>0&&d("camels",GM(),f(t.camels,M=>p(M,Ze.desert),{spacing:25,size:[2,2.4]}),[180,360],[1,1],!1),t.bores>0&&d("bores",WM(A),f(t.bores,M=>p(M,Ze.scrub)+p(M,Ze.desert)*.4+p(M,Ze.tropical)*.2*(1-y(M)),{spacing:22,size:[2.2,2.6]}),[300,650],[1,1],!1),t.billabongs>0){let M=[],I=(s.rivers||[]).filter(x=>(x.rank??99)<=10),C=0;for(;M.length<t.billabongs&&C++<t.billabongs*30&&I.length;){let x=I[Math.floor(l()*I.length)].line,T=x[Math.floor(l()*x.length)],[R,L]=st(T[0],T[1]),U=l()*6.28,N=2+l()*3,G=R+Math.cos(U)*N,W=L+Math.sin(U)*N,F=n.indexAt(G,W);if(!u(F)||M.some(ae=>Math.abs(ae.x-G)<6&&Math.abs(ae.z-W)<6))continue;let J=this._frame(G,W,l()*6.28,.15);J&&M.push({x:G,y:n.heightAt(G,W)-.02,z:W,s:o*(1.4+l()*.8),q:J,color:new ge().setScalar(.92+l()*.12)})}let w=f(Math.round(t.billabongs*.35),x=>p(x,Ze.desert)*.6+p(x,Ze.scrub)*.5,{spacing:35,size:[1.3,1.9],slope:.15});d("billabongs",XM(),M.concat(w),[500,1100],[350,2],!1)}}update(e,t,n){this.uTime.value+=t,this.uShimmer.value=n.outback?.lakeShimmer??1;for(let s of this.sets)s.update(e)}};var $M=1,qM=3,KM=2,Kp=2,dT=Math.PI*2;function za(i,e,t){let{nx:n,ny:s}=i.G,r=(e-i.x0)/i.dx,a=(t-i.z0)/i.dz,l=Math.floor(r),o=Math.floor(a);if(l<0||o<0||l>=n-1||o>=s-1)return-1;let c=r-l,h=a-o,u=o*n+l,d=i.Y,f=d[u],p=d[u+1],y=d[u+n],g=d[u+n+1];return l+o&1?c+h<=1?f+(p-f)*c+(y-f)*h:g+(y-g)*(1-c)+(p-g)*(1-h):h>=c?f+(g-y)*c+(y-f)*h:f+(p-f)*c+(g-p)*h}function jp(i,e,t){return Math.max(za(i,e,t),za(i,e+.6,t),za(i,e-.6,t),za(i,e,t+.6),za(i,e,t-.6))}var vc=class{constructor(e,t,n,s){this.T=t,this.kind=n,this.lines=[],this.lift=n==="rail"?.16:.14,this.width={value:1},this.u={uWidth:this.width,uNight:ji,uDetail:{value:0},uMinor:{value:0},uC2:{value:new ge},uC3:{value:new ge},uC4:{value:new ge},uRep:{value:n==="rail"?.14:.55}},this.mat=new Wn({color:16777215,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6}),this.mat.onBeforeCompile=r=>{Object.assign(r.uniforms,this.u),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; attribute vec3 aW; uniform float uWidth; varying float vSide; varying float vS; varying float vMinor;`).replace("#include <begin_vertex>","vec3 transformed = position + vec3(aN.x, 0.0, aN.y) * aN.z * aW.y * uWidth; vSide = aN.z; vS = aW.x; vMinor = aW.z;");let a=n==="rail";r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight; uniform float uDetail; uniform float uRep; uniform float uMinor; varying float vMinor; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uC4; varying float vSide; varying float vS;`).replace("#include <color_fragment>",a?`#include <color_fragment>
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
          }`)},this.mat.customProgramCacheKey=()=>"oz-transport-ribbon-"+n,this.mesh=new Tt(new Rt,this.mat),this.mesh.renderOrder=s,this.mesh.frustumCulled=!1,e.add(this.mesh)}rebuild(){let e=[],t=[],n=[],s=[];for(let{line:a,wf:l,minor:o=0}of this.lines){let c=[];for(let f=0;f<a.length-1;f++){let[p,y]=st(a[f][0],a[f][1]),[g,m]=st(a[f+1][0],a[f+1][1]),v=Math.max(1,Math.ceil(Math.hypot(g-p,m-y)/qM));for(let _=0;_<v;_++)c.push([p+(g-p)*_/v,y+(m-y)*_/v])}let h=a[a.length-1];if(c.push(st(h[0],h[1])),c.length<2)continue;let u=e.length/3,d=0;for(let f=0;f<c.length;f++){f>0&&(d+=Math.hypot(c[f][0]-c[f-1][0],c[f][1]-c[f-1][1]));let p=c[Math.max(0,f-1)],y=c[Math.min(c.length-1,f+1)],g=y[0]-p[0],m=y[1]-p[1],v=Math.hypot(g,m)||1;g/=v,m/=v;let _=Math.max(.05,jp(this.T,c[f][0],c[f][1]))+this.lift;for(let b of[-1,1])e.push(c[f][0],_,c[f][1]),t.push(-m,g,b),n.push(d,l,o);if(f>0){let b=u+(f-1)*2;s.push(b,b+1,b+2,b+1,b+3,b+2)}}}let r=new Rt;r.setAttribute("position",new lt(e,3)),r.setAttribute("aN",new lt(t,3)),r.setAttribute("aW",new lt(n,3)),r.setIndex(s),this.mesh.geometry.dispose(),this.mesh.geometry=r,this.tris=s.length/3}};function kn(i,e,t,n,s,r,a,l={}){let o=new Gt(i,e,t).translate(n,s+e/2,r).toNonIndexed();o.deleteAttribute("uv");let c=o.attributes.position.count,h=new ge(a),u=new Float32Array(c*3);for(let d=0;d<c;d++)u.set([h.r,h.g,h.b],d*3);o.setAttribute("color",new rt(u,3));for(let d of["aWin","aLoad"]){let f=new Float32Array(c);if(l[d]==="top"){let p=o.attributes.position.array;for(let y=0;y<c;y++)f[y]=p[y*3+1]>s+e*.99?1:0}else f.fill(l[d]||0);o.setAttribute(d,new rt(f,1))}return o}var Nu="#2a2622",Jp="#3a4650";function ZM(){return Rn([kn(.9,.22,.96,0,0,0,Nu),kn(.92,.6,.72,0,.22,-.12,"#ffffff"),kn(.96,.78,.26,0,.22,.35,"#ffffff"),kn(.98,.2,.1,0,.66,.44,Jp),kn(.7,.08,.5,0,.82,-.15,"#9a9a96")])}function jM(){return Rn([kn(.8,.2,.9,0,0,0,Nu),kn(.94,.72,.94,0,.2,0,"#ffffff",{aLoad:"top"}),kn(.96,.16,.86,0,.56,0,"#ffffff",{aWin:1})])}function JM(){return Rn([kn(1,.5,1,0,.08,0,"#ffffff"),kn(.86,.36,.55,0,.58,-.05,Jp),kn(.8,.06,.5,0,.94,-.05,"#ffffff"),kn(.9,.12,.9,0,0,0,Nu)])}var xc={ip:{speed:.3,locos:2,loco:["#a8322d"],cars:16,car:["#c7cbcf"],kind:1},ghan:{speed:.28,locos:2,loco:["#a8322d"],cars:18,car:["#c7cbcf"],kind:1},passenger:{speed:.36,locos:1,loco:["#d8dde0","#2f4f8f"],cars:6,car:["#cfd4d8"],kind:1},freight:{speed:.25,locos:2,loco:["#e2a92b","#2f4f8f","#3a6f4a"],cars:20,car:["#a8452f","#2f5f8f","#c9a13a","#4f6f4f","#8a8f96","#d0c8b8"],kind:0},coal:{speed:.22,locos:3,loco:["#2f4f8f","#e2a92b"],cars:26,car:["#3a3a3a"],kind:3},ore:{speed:.2,locos:3,loco:["#e06a1f","#c0c4c8"],cars:40,car:["#7a3a22"],kind:2},suburban:{speed:.3,locos:1,loco:["#e8e4da","#d8b23a"],cars:4,car:["#d0d4d8","#c9c2b0"],kind:1}},Zp={ip:1.3,ghan:1.3,passenger:1.2,freight:1,coal:1.6,ore:3},QM=["#e8e4da","#b8413a","#3f5f8f","#2b2b2b","#8a8f96","#d8c49a","#4f6f4f","#f0f0ec"],ew=["#c8302a","#e8e4da","#2f5f9f","#e0a020","#3a3a3a"],tw=["#d8d4cc","#9aa0a6","#b8b0a0","#c0563a","#e8e4da"],_c=class{constructor(e,t){let n=e.map(([l,o])=>st(l,o)),s=[0];for(let l=1;l<n.length;l++)s.push(s[l-1]+Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]));this.L=s[s.length-1];let r=Math.max(2,Math.ceil(this.L/$M)+1);this.n=r,this.h=this.L/(r-1),this.x=new Float32Array(r),this.z=new Float32Array(r),this.y=new Float32Array(r);let a=0;for(let l=0;l<r;l++){let o=l*this.h;for(;a<s.length-2&&s[a+1]<o;)a++;let c=(o-s[a])/(s[a+1]-s[a]||1);this.x[l]=n[a][0]+(n[a+1][0]-n[a][0])*c,this.z[l]=n[a][1]+(n[a+1][1]-n[a][1])*c}this.heights(t,.14)}heights(e,t){for(let n=0;n<this.n;n++)this.y[n]=Math.max(.05,jp(e,this.x[n],this.z[n]))+t}},bc=class{constructor(e,t,n=window.OZ_TRANSPORT){this.scene=e,this.T=t,this.D=n||{highways:[],secondary:[],rail:[],railRoutes:[],roadRoutes:[]},this.hwy=new vc(e,t,"road",3),this.rail=new vc(e,t,"rail",4),this.hwy.lines=[...this.D.highways.map(a=>({line:a,wf:1})),...this.D.secondary.map(a=>({line:a,wf:.72,minor:1}))];let s=this.D.railMain||[];this.rail.lines=this.D.rail.map((a,l)=>s[l]===0?{line:a,wf:.62,minor:1}:{line:a,wf:1,minor:0}),this.railRoutes=this.D.railRoutes.map(a=>Object.assign(new _c(a.line,t),{name:a.name,kind:a.kind,rail:!0})),this.roadRoutes=this.D.roadRoutes.map(a=>Object.assign(new _c(a.line,t),{name:a.name,outback:!!a.outback,rail:!1})),this.cover=new Set;for(let{line:a}of this.hwy.lines)for(let l=0;l<a.length-1;l++){let[o,c]=st(a[l][0],a[l][1]),[h,u]=st(a[l+1][0],a[l+1][1]),d=Math.ceil(Math.hypot(h-o,u-c)/4)+1;for(let f=0;f<=d;f++)this.cover.add(Math.floor((o+(h-o)*f/d)/10)+","+Math.floor((c+(u-c)*f/d)/10))}let r=a=>{let l=new kt({vertexColors:!0,roughness:.6,metalness:.15});return l.onBeforeCompile=o=>{o.uniforms.uNight=ji,a&&(o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aWin; attribute float aLoad; attribute float aKind; varying float vWin;`).replace("#include <color_vertex>",`#include <color_vertex>
              vWin = aWin * step(0.5, aKind) * step(aKind, 1.5);
              vColor.rgb = mix(vColor.rgb, vec3(0.16, 0.19, 0.22), vWin);
              float ld = aLoad * step(1.5, aKind);
              vColor.rgb = mix(vColor.rgb, aKind > 2.5 ? vec3(0.07) : vec3(0.42, 0.17, 0.09), ld);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight; varying float vWin;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.62, 0.28) * vWin * uNight * 0.9;`))},l.customProgramCacheKey=()=>"oz-transport-vehicle-"+a,l};this.locoMat=r(!1),this.boxMat=r(!0),this.carMat=r(!1),this.geos={loco:ZM(),box:jM(),car:JM()},this.meshes={},this.lightsGeo=new Rt,this.lightU={uNight:ji,uOn:{value:1},uSize:{value:6}},this.lights=new la(this.lightsGeo,new fn({uniforms:this.lightU,transparent:!0,depthWrite:!1,blending:Ea,vertexShader:`attribute vec3 color; varying vec3 vC; uniform float uSize;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uSize; }`,fragmentShader:`varying vec3 vC; uniform float uNight; uniform float uOn;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = 1.0 - smoothstep(0.0, 1.0, d); a = a * a * 0.6 + (1.0 - smoothstep(0.0, 0.45, d)) * 0.9;
          gl_FragColor = vec4(vC * a * uNight * uOn * 1.6, 1.0); }`})),this.lights.frustumCulled=!1,this.lights.renderOrder=6,e.add(this.lights),this.key="",this.ms=0,this.stats={}}filterTracks(e,t=!0){return t?e.filter(n=>{let s=0;for(let[r,a]of n){let[l,o]=st(r,a);this.cover.has(Math.floor(l/10)+","+Math.floor(o/10))&&s++}return s/n.length<.6}):e}rebuildHeights(){this.hwy.rebuild(),this.rail.rebuild();for(let e of this.railRoutes)e.heights(this.T,this.rail.lift);for(let e of this.roadRoutes)e.heights(this.T,this.hwy.lift)}_buildVehicles(e){let t=dt(4242),n=x=>x[Math.floor(t()*x.length)%x.length],s=[],r={loco:[],box:[],car:[]},a=(x,T,R,L,U,N,G=0)=>{let W=x.len+R/2;x.len+=R+(T==="car"?0:.06);let F=r[T];x.units.push({mesh:T,i:F.length,off:W,len:R,w:L,h:U}),F.push({col:new ge(N),kind:G})},l=(this.T.G.places||[]).filter(x=>x.tier==="metropolis"||x.tier==="capital").map(x=>st(x.lon,x.lat)),o=(x,T)=>l.some(([R,L])=>Math.hypot(R-x,L-T)<30),c=(x,T)=>{let R=[];return o(x.x[0],x.z[0])&&R.push([0,Math.min(x.L,T)]),o(x.x[x.n-1],x.z[x.n-1])&&R.push([Math.max(0,x.L-T),Math.min(x.L,T)]),R},h=(x,T,R,L,U,N)=>{let G={route:x,a:R,L,S:U*2*L,speed:T.speed*(.9+t()*.2),units:[],len:0,rail:!0,light:[1,.9,.7]},W=n(T.loco),F=Math.max(1,Math.round(N*(.75+t()*.5)*e.trainLength));for(let J=0;J<T.locos;J++)a(G,"loco",.95,.32,.42,W);for(let J=0;J<F;J++)a(G,"box",T.kind===1?.95:.62,.3,T.kind===0?.36:.34,n(T.car),T.kind);s.push(G)},u=(x,T,R,L,U)=>{let N={route:x,a:T,L:R,S:L*2*R,units:[],len:0,rail:!1,light:[1,.95,.8]},G=t(),W=U?G<.42:!1,F=U?G<.62:G<.3,J=!U&&G<.08;if(F||W){N.speed=.24*(.92+t()*.12),a(N,"loco",.3,.2,.26,n(ew));let ae=W?3:J?2:1,ce=n(tw);for(let ye=0;ye<ae;ye++)a(N,"box",.56,.2,.24,ce)}else N.speed=.32*(.88+t()*.24),a(N,"car",.34,.17,.13,n(QM));s.push(N)},d=this.railRoutes,f=d.reduce((x,T)=>x+T.L*Zp[T.kind],0),p=Math.round(e.trains),y=d.map(x=>(p>=d.length?1:0)+x.L*Zp[x.kind]/f*Math.max(0,p-(p>=d.length?d.length:0))),g=y.map(Math.floor),m=p-g.reduce((x,T)=>x+T,0);y.map((x,T)=>[x-Math.floor(x),T]).sort((x,T)=>T[0]-x[0]).slice(0,m).forEach(([,x])=>g[x]++),d.forEach((x,T)=>{let R=xc[x.kind]||xc.freight;for(let L=0;L<g[T];L++)h(x,R,0,x.L,(L+t()*.6)/g[T],R.cars)});let v=d.flatMap(x=>x.kind==="passenger"||x.kind==="ip"||x.kind==="freight"?c(x,70).map(T=>[x,T]):[]);for(let x=0;x<Math.round(e.suburbanTrains||0)&&v.length;x++){let[T,[R,L]]=v[x%v.length];h(T,xc.suburban,R,L,t(),xc.suburban.cars)}let _=this.roadRoutes,b=_.reduce((x,T)=>x+T.L,0),A=Math.round(e.cars*(e.cityTraffic||0)),M=Math.round(e.cars)-A,I=0;_.forEach(x=>{let T=Math.round((I+x.L)/b*M)-Math.round(I/b*M);I+=x.L;for(let R=0;R<T;R++)u(x,0,x.L,(R+t()*.8)/T,x.outback)});let C=_.flatMap(x=>c(x,110).map(T=>[x,T]));for(let x=0;x<A&&C.length;x++){let[T,[R,L]]=C[x%C.length];u(T,R,L,t(),!1)}for(let x of Object.keys(r)){let T=this.meshes[x];T&&(this.scene.remove(T),T.dispose());let R=Math.max(1,r[x].length),L=new Si(this.geos[x],x==="loco"?this.locoMat:x==="box"?this.boxMat:this.carMat,R);L.instanceMatrix.setUsage(Kl),L.frustumCulled=!1,L.castShadow=!1,L.receiveShadow=!1;let U=new Float32Array(R);r[x].forEach((N,G)=>{L.setColorAt(G,N.col),U[G]=N.kind}),x==="box"&&this.geos.box.setAttribute("aKind",new Hi(U,1)),L.count=r[x].length,L.renderOrder=5,L.instanceColor&&(L.instanceColor.needsUpdate=!0),this.scene.add(L),this.meshes[x]=L}this.V=s;let w=s.length*2;this.lightPos=new Float32Array(w*3),this.lightCol=new Float32Array(w*3),this.lightsGeo.dispose(),this.lightsGeo=new Rt,this.lightsGeo.setAttribute("position",new rt(this.lightPos,3).setUsage(Kl)),this.lightsGeo.setAttribute("color",new rt(this.lightCol,3)),this.lights.geometry=this.lightsGeo,this.stats={trains:s.filter(x=>x.rail).length,roadVehicles:s.filter(x=>!x.rail).length,units:r.loco.length+r.box.length+r.car.length}}apply(e){let t=e.transport||{};this.P=t,this.hwy.mat.color.set(t.highwayColour),this.hwy.mat.opacity=t.highways?t.highwayOpacity:0,this.hwy.mesh.visible=!!t.highways,this.hwy.u.uC2.value.set(t.highwayLine),this.hwy.u.uC3.value.set(t.highwayShoulder),this.rail.mat.color.set(t.railColour),this.rail.mat.opacity=t.rail?t.railOpacity:0,this.rail.mesh.visible=!!t.rail,this.rail.u.uC2.value.set(t.ballastColour),this.rail.u.uC3.value.set(t.sleeperColour),this.rail.u.uC4.value.set("#b9b6ae");let n=[t.trains,t.cars,t.trainLength,t.suburbanTrains,t.cityTraffic].join("|");n!==this.key&&(this.key=n,this._buildVehicles(t))}_time(e){this._acc=(this._acc||0)+performance.now()-e,this._n=(this._n||0)+1,this._n>=60&&(this.ms=this._acc/this._n,this._acc=0,this._n=0)}update(e,t){let n=performance.now(),s=this.P;if(!s)return;let r=s.highwayWidth*je.clamp(t/900,s.highwayMinZoom,3);this.hwy.width.value=r,this.rail.width.value=s.railWidth*je.clamp(t/900,s.railMinZoom,2.4);let a=1-je.smoothstep(t,s.detailStartKm,s.detailEndKm);this.hwy.u.uDetail.value=a,this.rail.u.uDetail.value=a;let l=je.smoothstep(t,350,1400)*s.minorFade;this.hwy.u.uMinor.value=l*.6,this.rail.u.uMinor.value=l;let o=je.clamp(t/s.zoomRefKm,1,60),c=Kp*Math.pow(o,s.zoomScale),h=Kp*Math.pow(o,s.zoomScale*.75),u=1-je.smoothstep(t,s.fadeStartKm,s.fadeEndKm),d=u>.001&&(s.trainsOn||s.carsOn);for(let M in this.meshes)this.meshes[M].visible=d;if(this.lights.visible=d&&ji.value>.02&&s.headlights>0,!d){this._time(n);return}this.lightU.uOn.value=s.headlights*u,this.lightU.uSize.value=je.clamp(11*Math.pow(o,.12),6,16)*(window.devicePixelRatio>1?1.5:1);let f=KM*Math.pow(o,s.speedZoom)*e,p={loco:this.meshes.loco.instanceMatrix.array,box:this.meshes.box.instanceMatrix.array,car:this.meshes.car.instanceMatrix.array},y=this.lightPos,g=this.lightCol,m=0,v=r*.48,_=Pi.value.x,b=Pi.value.z,A=Math.max(300,t*2.8);for(let M=0;M<this.V.length;M++){let I=this.V[M],C=I.route,w=I.L,x=2*w,T=I.a,R=I.rail?s.trainsOn:s.carsOn,L=(I.rail?s.trainScale:s.carScale)*(R?u:0),U=L*h,N=L*c;I.S=(I.S+I.speed*(I.rail?s.trainSpeed:s.carSpeed)*f)%x;let G=4+2*U;{let W=I.S,F=T+(W<w?W:x-W),J=Math.min(C.n-1,F/C.h|0);if(Math.hypot(C.x[J]-_,C.z[J]-b)>A+I.len*U){if(!I.hidden){for(let ce of I.units)p[ce.mesh].fill(0,ce.i*16,ce.i*16+16);I.hidden=!0}continue}I.hidden=!1}for(let W=0;W<I.units.length;W++){let F=I.units[W],J=I.S-F.off*U;J=(J%x+x)%x;let ae=J<w,ce=ae?J:x-J,ye=T+ce,Ne=Math.max(.5,F.len*U*.5),be=Math.min(C.n-1,Math.max(0,(ye-Ne)/C.h)),oe=Math.min(C.n-1,Math.max(0,(ye+Ne)/C.h)),$=Math.min(C.n-1,ye/C.h),ie=be|0,xe=Math.min(C.n-1,ie+1),De=be-ie,B=oe|0,pe=Math.min(C.n-1,B+1),Te=oe-B,k=$|0,ee=Math.min(C.n-1,k+1),te=$-k,Z=C.x[B]+(C.x[pe]-C.x[B])*Te-(C.x[ie]+(C.x[xe]-C.x[ie])*De),Q=C.y[B]+(C.y[pe]-C.y[B])*Te-(C.y[ie]+(C.y[xe]-C.y[ie])*De),le=C.z[B]+(C.z[pe]-C.z[B])*Te-(C.z[ie]+(C.z[xe]-C.z[ie])*De);ae||(Z=-Z,Q=-Q,le=-le);let de=Math.hypot(Z,le)||1e-6;Q=je.clamp(Q/de,-.5,.5),Z/=de,le/=de;let _e=Math.sqrt(1+Q*Q),ke=Z/_e,We=Q/_e,E=le/_e,S=le,H=-Z,P=We*H,X=E*S-ke*H,q=-We*S,ue=C.x[k]+(C.x[ee]-C.x[k])*te,he=C.y[k]+(C.y[ee]-C.y[k])*te,we=C.z[k]+(C.z[ee]-C.z[k])*te;I.rail||(ue+=S*v,we+=H*v);let Pe=Math.min(1,Math.min(ce,w-ce)/G),fe=U*(Pe<=0?0:Pe*Pe*(3-2*Pe)),Se=U>0?fe*N/U:0,Oe=F.w*Se,Ge=F.h*Se,Le=F.len*fe,Ye=p[F.mesh],V=F.i*16;if(Ye[V]=S*Oe,Ye[V+1]=0,Ye[V+2]=H*Oe,Ye[V+3]=0,Ye[V+4]=P*Ge,Ye[V+5]=X*Ge,Ye[V+6]=q*Ge,Ye[V+7]=0,Ye[V+8]=ke*Le,Ye[V+9]=We*Le,Ye[V+10]=E*Le,Ye[V+11]=0,Ye[V+12]=ue,Ye[V+13]=he,Ye[V+14]=we,Ye[V+15]=1,W===0){let ve=m*3,Ae=F.len*fe*.55;y[ve]=ue+ke*Ae,y[ve+1]=he+F.h*Se*.5,y[ve+2]=we+E*Ae;let Fe=fe>0?1:0;g[ve]=I.light[0]*Fe,g[ve+1]=I.light[1]*Fe,g[ve+2]=I.light[2]*Fe,m++}if(W===I.units.length-1&&!I.rail){let ve=m*3,Ae=F.len*fe*.55;y[ve]=ue-ke*Ae,y[ve+1]=he+F.h*Se*.4,y[ve+2]=we-E*Ae;let Fe=fe>0?.9:0;g[ve]=Fe,g[ve+1]=.08*Fe,g[ve+2]=.05*Fe,m++}}}for(let M in this.meshes)this.meshes[M].instanceMatrix.needsUpdate=!0;this.lights.visible&&(this.lightsGeo.setDrawRange(0,m),this.lightsGeo.attributes.position.needsUpdate=!0,this.lightsGeo.attributes.color.needsUpdate=!0),this._time(n)}};var Mc=i=>JSON.parse(JSON.stringify(i));function wc(i,e){for(let t of Object.keys(e))e[t]&&typeof e[t]=="object"&&!Array.isArray(e[t])?((!i[t]||typeof i[t]!="object")&&(i[t]={}),wc(i[t],e[t])):i[t]=e[t];return i}var Qp={continent:{lon:134,lat:-28.3,dist:6200},east:{lon:149.5,lat:-31,dist:1300},sydney:{lon:151.12,lat:-33.8,dist:120},melbourne:{lon:144.95,lat:-37.85,dist:150},uluru:{lon:131,lat:-25.3,dist:95},pilbara:{lon:117.9,lat:-22.6,dist:420},snowy:{lon:148.45,lat:-36.35,dist:230},reef:{lon:147.5,lat:-18.6,dist:750},tasmania:{lon:146.6,lat:-42.1,dist:650},barossa:{lon:138.9,lat:-34.6,dist:220},topend:{lon:132.6,lat:-13.2,dist:650}};function nw(){let i=window.OZ_SETTINGS,e=new URLSearchParams(location.search),t=e.get("preset")||i.startPreset||"A",n=Mc(i.defaults);i.presets[t]&&wc(n,i.presets[t]),e.has("t")&&(n.lighting.timeOfDay=+e.get("t")),e.has("m")&&(n.lighting.month=+e.get("m"));let s=t,r=Rp(window.OZ_DATA),a=document.getElementById("c"),l=new ec({canvas:a,antialias:n.quality.antialias,powerPreference:"high-performance",preserveDrawingBuffer:e.has("shot")});l.setPixelRatio(Math.min(window.devicePixelRatio,n.quality.maxPixelRatio)),l.toneMapping=hl,l.shadowMap.enabled=!0,l.shadowMap.type=nl;let o=new oa,c=new rn(35,1,1,2e4),h=new rc(r);o.add(h.mesh);let u=new cc(o,h),d=new pc(o,l);d.sun.shadow.mapSize.set(n.quality.shadowMapSize,n.quality.shadowMapSize);let f=new uc(o,h),p=new dc(o,h),y=new Ua(o,h),g=new gc(o,h),m=new yc(o,h);y.props=f;let v=new Rr(o,h,r.borders,{stepKm:4,lift:.3,order:3}),_=()=>r.rivers.filter(P=>(P.rank??99)<=n.borders.riverMaxRank).map(P=>P.line),b=new Rr(o,h,_(),{stepKm:5,lift:.15,order:2});function A(){let P=r.places||[],X=[],q=new Set,ue=P.map(we=>st(we.lon,we.lat)),he=(we,Pe)=>{let fe=h.indexAt(we,Pe);return fe>=0&&r.mask[fe]>120};return P.forEach((we,Pe)=>{let fe=P.map((Se,Oe)=>[Oe,Math.hypot(ue[Pe][0]-ue[Oe][0],ue[Pe][1]-ue[Oe][1])]).filter(([Se,Oe])=>Se!==Pe&&Oe<520).sort((Se,Oe)=>Se[1]-Oe[1]).slice(0,2);for(let[Se,Oe]of fe){let Ge=Math.min(Pe,Se)+"-"+Math.max(Pe,Se);if(q.has(Ge))continue;q.add(Ge);let Le=Math.max(2,Math.ceil(Oe/25)),Ye=[],V=!0;for(let ve=0;ve<=Le;ve++){let Ae=ve/Le,Fe=Math.sin(Ae*Math.PI)*(Math.sin(Pe*7.1+Se*3.3+Ae*9)*.06),Ee=we.lon+(P[Se].lon-we.lon)*Ae-(P[Se].lat-we.lat)*Fe,me=we.lat+(P[Se].lat-we.lat)*Ae+(P[Se].lon-we.lon)*Fe,[Xe,Qe]=st(Ee,me);if(!he(Xe,Qe)){V=!1;break}Ye.push([Ee,me])}V&&X.push(Ye)}}),X}let M=new bc(o,h),I=()=>M.filterTracks(A(),n.transport?.hideTracksNearHighways!==!1),C=new Rr(o,h,I(),{stepKm:4,lift:.12,order:2}),w=n.lighting.month;function x(){if(h.updateHeights(n),v.rebuild(),b.lines=_(),b.rebuild(),C.rebuild(),M.rebuildHeights(),W)for(let P of W.items)P.base.y=Math.max(0,h.heightAt(P.base.x,P.base.z)),P.group.position.y=P.base.y}function T(){h.updateColours(n,n.lighting.month),w=n.lighting.month}function R(){h.updateBiomes(n),T()}function L(){f.rebuild(n,n.lighting.month),g.rebuild(n),m.rebuild(n),y.rebuild(n)}function U(){p.rebuild(n),y.rebuild(n)}function N(){u.apply(n),v.set(n.palette.border,n.borders.opacity,n.borders.width),b.set(n.palette.river,n.borders.rivers?.85:0,n.borders.riverWidth),C.set(n.palette.road||"#e8d9b0",n.borders.roads?.75:0,n.borders.roadWidth||1),M.apply(n),G(),h.material.flatShading=!!n.terrain.flatShading,h.material.roughness=n.terrain.roughness,h.material.needsUpdate=!0,f.treeMat.flatShading=!0,l.setPixelRatio(Math.min(window.devicePixelRatio,n.quality.maxPixelRatio)),f.treeFade.value.set(n.trees.fadeStartKm,n.trees.fadeEndKm),f.rockFade.value.set(n.trees.fadeStartKm*.8,n.trees.fadeEndKm*.8),p.fade.value.set(n.cities.fadeStartKm,n.cities.fadeEndKm),p.glow.value=n.cities.windowGlow}function G(){let P=n.ui||{},X=document.documentElement.style;P.panel&&X.setProperty("--panel",P.panel),P.edge&&X.setProperty("--edge",P.edge),P.accent&&X.setProperty("--accent",P.accent),P.ink&&X.setProperty("--ink",P.ink),X.setProperty("--display",P.displayFont||"Georgia, serif"),X.setProperty("--body",P.bodyFont||'"Segoe UI", system-ui, sans-serif'),document.body.classList.toggle("lbl-pills",P.labelStyle==="pills")}let W=null;x(),R(),L(),U(),N(),W=new ac(o,h,r.sites);let F=new fc(c,a,()=>n,h.bounds);for(let P of document.querySelectorAll("#nav button")){let X=P.dataset.k,q=+P.dataset.d,ue=null,he=()=>{clearTimeout(ue),ue=null,X in F.hold&&(F.hold[X]=0)};P.addEventListener("pointerdown",we=>{if(we.preventDefault(),we.stopPropagation(),X==="home")return J("continent");if(X==="help"){let Pe=document.getElementById("help");Pe.style.display=Pe.style.display==="none"?"":"none";return}F.nudge(X,q),X in F.hold&&(ue=setTimeout(()=>F.hold[X]=q,350))}),P.addEventListener("pointerup",he),P.addEventListener("pointerleave",he),P.addEventListener("pointercancel",he)}function J(P,X=!1){let q=Qp[P];if(!q)return;let[ue,he]=st(q.lon,q.lat);F.flyTo(ue,he,q.dist,0),F.goalTilt=0,X&&F.snap()}J(e.get("view")||"continent",!0);let ae=document.getElementById("labels"),ce=new oc(ae,h,r),ye=document.getElementById("site");function Ne(P){W.selected=P.id;let X=La[P.id]||{},[q,ue]=st(P.lon,P.lat);F.flyTo(q,ue,170),F.goalTilt=0,window.dispatchEvent(new CustomEvent("oz:site",{detail:P})),!window.OZ_HUB&&(ye.innerHTML=`<div class="site-h" style="border-color:${X.colour}">${X.icon||""} ${P.name}</div>
      <div class="site-r">${P.anchor_town||""}, ${P.region||""} (${P.state})</div>
      <p>${X.blurb||""}</p>
      <div class="site-s">Site status: ${P.status||"proposed"}</div>
      <button id="enter">Enter sub-game</button> <button id="closeSite">Back to map</button>
      <div id="enterMsg" class="hint"></div>`,ye.style.display="block",ye.querySelector("#enter").onclick=()=>ye.querySelector("#enterMsg").textContent="Placeholder: in Phase 2 this launches the sub-game and passes the shared economy in and out.",ye.querySelector("#closeSite").onclick=()=>{ye.style.display="none",W.selected=null,J("continent"),window.dispatchEvent(new CustomEvent("oz:site",{detail:null}))})}for(let P of W.items)ce.addSite(P,Ne);let be=new ws;F.onClick=P=>{be.setFromCamera(P,c);let X=be.intersectObjects(W.pickables,!1)[0];X&&Ne(X.object.userData.site)};let oe=new lc({title:"Map style settings (H to hide)",width:320}),$={palette:()=>{T(),h.applyLines(n),h.applyTexture(n),N(),xe("props",L)},biomes:()=>{xe("biomes",()=>{R(),L()})},terrain:P=>{["elevationExaggeration","landLift","seabedScale","grooveKm","grooveDepth","regions","regionSource","regionSpacingKm","coastCliff","lineStyle"].includes(P)?xe("heights",()=>{x(),L(),U()}):["stateWash","borderTint","borderBandKm","grooveDark"].includes(P)?T():["territoryLinePx","territoryLineDark","stateLinePx","stateLineAlpha","stateLineHalo"].includes(P)?h.applyLines(n):["reliefShade","reliefFar","rockTexture","mottle"].includes(P)?h.applyTexture(n):N()},borders:P=>{P==="riverMaxRank"&&(b.lines=_(),b.rebuild()),N()},trees:P=>{P.startsWith("fade")?N():xe("props",L)},rocks:()=>xe("props",L),cities:P=>{P.startsWith("fade")||P==="windowGlow"?N():xe("cities",U)},landmarks:()=>xe("cities",U),rural:P=>{P.startsWith("fade")?g.fade.value.set(n.rural.fadeStartKm,n.rural.fadeEndKm):xe("rural",()=>g.rebuild(n))},outback:P=>{P!=="lakeShimmer"&&xe("outback",()=>m.rebuild(n))},ocean:()=>N(),lighting:P=>{P==="month"&&T()},ui:()=>G(),transport:P=>{P==="hideTracksNearHighways"&&(C.lines=I(),C.rebuild()),N()},quality:P=>{P==="shadowMapSize"&&(d.sun.shadow.mapSize.set(n.quality.shadowMapSize,n.quality.shadowMapSize),d.sun.shadow.map?.dispose(),d.sun.shadow.map=null),N()}},ie={};function xe(P,X){clearTimeout(ie[P]),ie[P]=setTimeout(X,180)}let De={preset:s,view:"continent",copy:()=>{navigator.clipboard?.writeText(JSON.stringify(n,null,2)),te("Current settings copied as JSON")},download:()=>ee(),reset:()=>k(s)},B=Object.keys(i.presets);oe.add(De,"preset",Object.fromEntries(B.map(P=>[i.presets[P].label||P,P]))).name("Visual option").onChange(k),oe.add(De,"view",Object.keys(Qp)).name("Go to").onChange(P=>J(P)),oe.add(De,"reset").name("Reset to option"),oe.add(De,"copy").name("Copy settings (JSON)"),oe.add(De,"download").name("Download settings.js");let pe={palette:"Colours",biomes:"Colour zones",terrain:"Terrain & elevation",borders:"Borders & rivers",trees:"Trees",rocks:"Rocks",cities:"Cities",landmarks:"Landmarks",rural:"Pastures & stations",outback:"Lakes & outback",markers:"Sub-game markers",ocean:"Ocean",lighting:"Time, season & light",camera:"Camera",labels:"Labels",quality:"Performance"};pe.transport="Roads, rail & traffic";let Te=[];for(let P of Object.keys(n)){if(P==="label")continue;let X=oe.addFolder(pe[P]||P);P!=="lighting"&&X.close();let q=(ue,he,we,Pe)=>{let fe=he[we];if(fe&&typeof fe=="object"){let Oe=ue.addFolder(we);Oe.close();for(let Ge of Object.keys(fe))q(Oe,fe,Ge,Pe+"."+Ge);return}let Se;if(Pe==="terrain.lineStyle")Se=ue.add(he,we,{"Soft thin lines":"soft","Carved grooves (Vassalia)":"carved"});else if(Pe==="terrain.regionSource")Se=ue.add(he,we,{"ABS SA3 (fine, ~170)":"sa3","ABS SA4 (coarse, 50)":"abs","Generated around towns":"towns"});else if(typeof fe=="string"&&fe.startsWith("#"))Se=ue.addColor(he,we);else if(typeof fe=="boolean")Se=ue.add(he,we);else if(typeof fe=="number"){let Oe=Yp[Pe]||[0,fe*3||1,(fe*3||1)/100];Se=ue.add(he,we,Oe[0],Oe[1],Oe[2])}else return;Se.onChange(()=>$[P]?.(we)),(Pe==="lighting.timeOfDay"||Pe==="lighting.month")&&Te.push(Se)};for(let ue of Object.keys(n[P]))q(X,n[P],ue,P+"."+ue)}e.get("gui")==="0"&&oe.hide();function k(P){s=P,De.preset=P;let X=Mc(i.defaults);i.presets[P]&&wc(X,i.presets[P]),wc(n,X),d.sun.shadow.mapSize.set(n.quality.shadowMapSize,n.quality.shadowMapSize),x(),R(),L(),U(),N(),oe.controllersRecursive().forEach(q=>q.updateDisplay()),document.getElementById("preset").textContent=i.presets[P]?.label||P,document.querySelectorAll("#presetBtns button").forEach(q=>q.classList.toggle("on",q.dataset.p===P))}function ee(){let P=Mc(n),X=Mc(i);X.presets.Custom=Object.assign({label:"Custom (saved from sliders)"},P),X.startPreset="Custom";let q=`/* OzBot map style settings - saved from the on-screen sliders. See README.md. */
window.OZ_SETTINGS = `+JSON.stringify(X,null,2)+`;
`,ue=document.createElement("a");ue.href=URL.createObjectURL(new Blob([q],{type:"text/javascript"})),ue.download="settings.js",ue.click(),te("settings.js downloaded. Replace the one in the map folder to keep this look.")}function te(P){let X=document.getElementById("toast");X.textContent=P,X.style.opacity=1,clearTimeout(te._t),te._t=setTimeout(()=>X.style.opacity=0,3e3)}let Z=document.getElementById("presetBtns");for(let P of B){let X=document.createElement("button");X.textContent=i.presets[P].label||P,X.dataset.p=P,X.onclick=()=>k(P),Z.appendChild(X)}document.querySelectorAll("#presetBtns button").forEach(P=>P.classList.toggle("on",P.dataset.p===s)),document.getElementById("preset").textContent=i.presets[s]?.label||s,window.addEventListener("keydown",P=>{P.target instanceof HTMLInputElement||((P.key==="h"||P.key==="H")&&(oe._hidden?oe.show():oe.hide(),document.body.classList.toggle("clean")),(P.key==="t"||P.key==="T")&&(n.lighting.autoTime=!n.lighting.autoTime,oe.controllersRecursive().forEach(X=>X.updateDisplay())),P.key==="Home"&&J("continent"))}),e.get("ui")==="0"&&document.body.classList.add("clean");function Q(){let P=window.innerWidth,X=window.innerHeight;l.setSize(P,X,!1),c.aspect=P/X,c.updateProjectionMatrix()}window.addEventListener("resize",Q),Q();let le=new Sa,de=0,_e=0,ke=0,We=0,E=document.getElementById("date"),S=document.getElementById("fps");function H(){let P=Math.min(le.getDelta(),.1);de+=P;let X=n.lighting;X.autoTime&&(X.timeOfDay=(X.timeOfDay+X.hoursPerSecond*P)%24,X.month=(X.month-1+X.monthsPerMinute*P/60)%12+1,Math.abs(X.month-w)>.12&&T()),F.update(P),Pi.value.copy(c.position);let q=d.update(n,u,F.target,F.dist);if(ji.value=q.night,u.uniforms.uTime.value=de,h.uniforms.uCamDist.value=F.dist,h.uniforms.uNight.value=q.night,u.uniforms.uCam.value.copy(c.position),u.update(q,c.position,F.target),f.update(c.position),p.update(c.position),y.update(F.dist),g.update(c.position),m.update(c.position,P,n),v.width.value=n.borders.width*je.clamp(F.dist/1300,.12,4),b.width.value=n.borders.riverWidth*je.clamp(F.dist/900,.12,3),C.width.value=(n.borders.roadWidth||1)*je.clamp(F.dist/900,.15,2.5),W.update(n,c,F.dist,de),M.update(P,F.dist),l.render(o,c),ce.update(n,c,F.dist,window.innerWidth,window.innerHeight),_e+=P,ke++,We+=P,_e>.5){let ue=l.info.render.triangles;S.textContent=`${Math.round(ke/_e)} fps \xB7 ${(ue/1e6).toFixed(2)}M tris \xB7 ${l.info.render.calls} draws`,_e=0,ke=0}if(We>.25){We=0;let ue=Math.floor(X.timeOfDay),he=Math.floor((X.timeOfDay-ue)*60);E.textContent=`${Xp(X.month)} \xB7 ${Wp(X.month)} \xB7 ${String(ue).padStart(2,"0")}:${String(he).padStart(2,"0")}`,X.autoTime&&Te.forEach(we=>we.updateDisplay())}requestAnimationFrame(H)}requestAnimationFrame(H),window.oz={S:n,setView:J,applyPreset:k,camera:F,renderer:l,markers:W,labels:ce,terrain:h,G:r,selectSite:Ne,recolour:()=>T(),stats:()=>({trees:f.counts,buildings:p.count,ornaments:{heroIcons:y.icons.length,heroTris:y.tris,ridgePeaks:f.ridgeCount||0,...g.counts,ruralTris:Math.round(g.tris),outback:m.counts,outbackTris:Math.round(m.tris)},tris:l.info.render.triangles,calls:l.info.render.calls}),lookAt:(P,X,q,ue=0,he=0)=>{let[we,Pe]=st(P,X);F.flyTo(we,Pe,q,ue),F.goalTilt=he,F.snap()},set:(P,X)=>{let q=P.split("."),ue=n;for(;q.length>1;)ue=ue[q.shift()];ue[q[0]]=X,$[P.split(".")[0]]?.(q[0])},ready:!0},window.oz.transport=M,window.oz.transportStats=()=>({...M.stats,updateMs:+M.ms.toFixed(3),hwyTris:M.hwy.tris,railTris:M.rail.tris}),document.getElementById("loading").style.display="none"}try{nw()}catch(i){console.error(i),document.getElementById("loading").textContent="Error: "+i.message}var Fu=[{key:"aud",label:"AUD/USD",dp:4,vol:.0045,title:"Australian dollar in US dollars",get:i=>i.national.aud},{key:"shares",label:"Shares",dp:0,vol:.008,title:"Share index (illustrative; January 2027 = 1000)",get:(i,e)=>e.shares},{key:"bond",label:"10-yr bond",dp:2,unit:"%",vol:.006,abs:!0,title:"10-year government bond yield",get:i=>i.national.bondYield},{key:"ironOre",label:"Iron ore",dp:1,vol:.013,title:"Iron ore price index (100 is the long-run normal)",get:i=>i.commodity.ironOre},{key:"gold",label:"Gold",dp:1,vol:.008,title:"Gold price index (100 is the long-run normal)",get:i=>i.commodity.gold},{key:"oil",label:"Oil",dp:1,vol:.014,title:"Oil price index (100 is the long-run normal)",get:i=>i.commodity.oil},{key:"lng",label:"LNG",dp:1,vol:.011,title:"LNG price index (100 is the long-run normal)",get:i=>i.commodity.lng},{key:"wheat",label:"Wheat",dp:1,vol:.011,title:"Wheat price index (100 is the long-run normal)",get:i=>i.commodity.wheat},{key:"beef",label:"Beef",dp:1,vol:.008,title:"Beef price index (100 is the long-run normal)",get:i=>i.commodity.beef},{key:"wineBulk",label:"Bulk wine",dp:1,vol:.006,title:"Bulk wine price index (100 is the long-run normal)",get:i=>i.commodity.wineBulk}];function em(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var tm=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0},nm=i=>Math.sqrt(-2*Math.log(1-i()*.999999))*Math.cos(2*Math.PI*i()),iw=(i,e,t)=>Math.max(e,Math.min(t,i)),im=i=>({comm:i.world.commodityPrices,conf:i.national.businessConfidence,bond:i.national.bondYield,fsi:i.national.fsi});function sm(i){return{shares:1e3,last:im(i),prev:null,values:null}}function rm(i,e,t){let n=im(e),s=i.last,r=em(tm(`${t}:shares:${e.month}`)),a=.45+.3*((n.comm/s.comm-1)*100)+.12*(n.conf-s.conf)-3*(n.bond-s.bond)-.2*(n.fsi-s.fsi)+1.6*nm(r),o={shares:i.shares*(1+iw(a,-18,12)/100),last:n,prev:i.values,values:null};return o.values=Uu(e,o),o}function Uu(i,e){return Object.fromEntries(Fu.map(t=>[t.key,t.get(i,e)]))}function am(i,e,{n:t=21,vol:n=.01,abs:s=!1,seed:r=1,jumpDay:a=null}={}){let l=em(r),o=[],c=s?n*10:n*Math.abs(i||1),h=0,u=[];for(let d=0;d<t;d++)h+=nm(l)*c,u.push(h);for(let d=0;d<t;d++){let f=(d+1)/t,p=a==null?i+(e-i)*f:i+(e-i)*(.25*f+.75*(d>=a?1:0));o.push(p+u[d]-u[t-1]*f)}return o[t-1]=e,o}function om(i){return i.some(e=>e.kind==="rba"&&e.major)?2:i.some(e=>e.kind==="shock")?9:i.some(e=>e.kind==="treasury"&&e.major)?6:null}var lm=(i,e,t)=>tm(`${i}:${e}:${t}`);var cm=1;var dm=[{key:"purchasesAdj",label:"Government spending",hint:"Roads, hospitals, defence, services",unit:"% of GDP",scale:100,min:-.03,max:.04,step:.001,base:0,signed:!0},{key:"transfersAdj",label:"Payments to households",hint:"Pensions, benefits, cost-of-living payments",unit:"% of GDP",scale:100,min:-.02,max:.03,step:.001,base:0,signed:!0},{key:"companyTax",label:"Company tax rate",hint:"Tax on business profits",unit:"%",scale:100,min:.2,max:.4,step:.005,base:.3},{key:"gst",label:"GST",hint:"Tax on most goods and services",unit:"%",scale:100,min:.05,max:.15,step:.005,base:.1}],sw=Object.fromEntries(dm.map(i=>[i.key,i])),Bu=[{id:"drought",label:"Drought",supply:!0},{id:"floods",label:"Floods",supply:!0},{id:"cyclone",label:"Cyclone",supply:!0},{id:"bushfires",label:"Bushfires",supply:!0},{id:"china_property_slump",label:"Chinese property slump"},{id:"commodity_supercycle",label:"Commodity boom"},{id:"global_financial_crisis",label:"Global financial crisis"},{id:"oil_shock",label:"Oil price shock",supply:!0},{id:"housing_frenzy",label:"Housing frenzy"},{id:"tourism_surge",label:"Tourism surge"}],hm=(i,e)=>Math.round(i/e)*e,um=(i,e,t)=>Math.max(e,Math.min(t,i)),Ns=class i{constructor(e={}){if(e.save){if(e.save.v!==cm)throw new Error("This save is from a different version of the hub.");this.eco=Qc.deserialize(e.save.eco),this.budgetDone=e.save.budgetDone||null,this.seed=e.save.seed,this.snap=this.eco.snapshot(),this.market=e.save.market||null}else this.seed=e.seed??2027,this.eco=new Qc({seed:this.seed,seats:e.seats,rbaStance:e.rbaStance,treasurerStyle:e.treasurerStyle}),this.budgetDone=null,this.snap=this.eco.advanceMonth();this.market||(this.market=sm(this.snap),this.market.values=Uu(this.snap,this.market)),this.lastNews=[]}get seats(){return this.snap.seats}get history(){return this.eco.history}get month(){return this.snap.month}get dateLabel(){return`${this.snap.calendar.monthName} ${this.snap.calendar.year}`}news(e=0){return this.eco.newsSince(e)}site(e){return this.eco.snapshot(e)}delta(e){let t=this.history;if(t.length<2)return 0;let n=t[t.length-1][e],s=t[t.length-2][e];return typeof n=="number"&&typeof s=="number"?n-s:0}comingUp(){let e=[],t=this.snap.calendar;t.rbaMeetingIn!=null&&e.push({kind:"rba",inMonths:t.rbaMeetingIn,label:"Reserve Bank meets"});let n=+this.snap.date.slice(5),s=r=>(r-n+12)%12||12;return e.push({kind:"budget",inMonths:s(5),label:"Budget"}),e.push({kind:"myefo",inMonths:s(12),label:"Mid-year update"}),e.sort((r,a)=>r.inMonths-a.inMonths)}setSeat(e,t){this.eco.setSeat(e,t),this._refresh()}setRbaStance(e){this.eco.setRbaStance(e),this._refresh()}setTreasurerStyle(e){this.eco.setTreasurerStyle(e),this._refresh()}gate(){let e=this.snap.calendar.next,t=this.snap.seats;return t.rba==="player"&&e.rbaMeeting&&t.pendingCash===null?{seat:"rba",date:e.date}:t.treasurer==="player"&&e.budget&&this.budgetDone!==e.date?{seat:"treasurer",date:e.date}:null}rbaAdvice(){return this.eco.rbaAdvice()}decideRate(e){let t=um(hm(e,.05),.1,15);return this.eco.setCashRate(+t.toFixed(2)),this._refresh(),+t.toFixed(2)}clearRateDecision(){this.eco.setSeat("rba","auto"),this.eco.setSeat("rba","player"),this._refresh()}fiscal(){let e=this.eco.sim.policy,t=this.snap.budget.pendingBudget||{},n=this.eco.ms.fiscal||{};return dm.map(s=>{let r=typeof n[s.key]=="number"?n[s.key]:e[s.key];return{...s,current:r,pending:typeof t[s.key]=="number"?t[s.key]:null}})}decideFiscal(e,t="now",n=null){let s=Object.fromEntries(this.fiscal().map(o=>[o.key,o.current])),r={},a=[];for(let[o,c]of Object.entries(e)){let h=sw[o];if(!h)throw new Error("Unknown lever: "+o);let u=+um(hm(c,h.step),h.min,h.max).toFixed(5);Math.abs(u-s[o])<h.step/2||(r[o]=u,a.push(rw(h,s[o],u)))}if(t==="budget"&&(this.budgetDone=this.snap.calendar.next.budget?this.snap.calendar.next.date:this.budgetDone),!a.length)return this._refresh(),[];let l=n||(t==="budget"?"Budget":"Treasurer acts");return this.eco.setFiscal(r,{effective:t,note:`${l}: ${a.join("; ")}.`}),this._refresh(),a}passBudget(){this.snap.calendar.next.budget&&(this.budgetDone=this.snap.calendar.next.date)}triggerEvent(e){let t=Bu.find(s=>s.id===e);if(!t)throw new Error("Unknown event: "+e);let n=this.eco.injectShock({id:e,supply:!!t.supply});return this._refresh(),n}step(){let e=this.gate();if(e)return{blocked:e};let t=this.snap.month;return this.snap=this.eco.advanceMonth(),this.market=rm(this.market,this.snap,this.seed),this.lastNews=this.eco.newsSince(t+1),{snap:this.snap,news:this.lastNews}}markets(){let e=this.market,t=om(this.lastNews);return Fu.map(n=>{let s=e.values[n.key],r=e.prev?e.prev[n.key]:s;return{...n,from:r,to:s,path:am(r,s,{vol:n.vol,abs:n.abs,seed:lm(this.seed,n.key,this.snap.month),jumpDay:t})}})}serialize(){return{v:cm,seed:this.seed,savedAt:this.snap.date,budgetDone:this.budgetDone,market:this.market,eco:this.eco.serialize()}}static load(e){return new i({save:e})}_refresh(){this.snap=this.eco.snapshot()}};function rw(i,e,t){let n=(t-e)*i.scale;if(i.signed){let s=n>0?"up":"down";return`${i.label.toLowerCase()} ${s} ${Math.abs(n).toFixed(1)}% of GDP`}return`${i.label} ${n>0?"raised":"cut"} from ${(e*i.scale).toFixed(1)}% to ${(t*i.scale).toFixed(1)}%`}function ne(i,e,...t){let n=document.createElement(i);if(e)for(let[s,r]of Object.entries(e))r===!1||r==null||(s==="class"?n.className=r:s==="text"?n.textContent=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):r===!0?n.setAttribute(s,""):n.setAttribute(s,r));return cn(n,t)}function cn(i,...e){for(let t of e.flat(1/0))t===!1||t==null||t===""||i.append(t.nodeType?t:document.createTextNode(String(t)));return i}var li=i=>{for(;i.firstChild;)i.removeChild(i.firstChild);return i},fm="\u2212",Ou=(i,e=1)=>(i<0?fm:"")+Math.abs(i).toFixed(e),Mt=(i,e=1)=>Ou(i,e)+"%",Cr=(i,e=1,t="")=>(i>0?"+":i<0?fm:"")+Math.abs(i).toFixed(e)+t,pm=i=>"US"+(i*100).toFixed(1)+"\xA2",mm=["January","February","March","April","May","June","July","August","September","October","November","December"],gm=i=>`${mm[+i.slice(5)-1]} ${i.slice(0,4)}`,ym=(i,e)=>mm[(+i.slice(5)-1+e)%12],Sc=i=>i<=0?"this month":i===1?"next month":`in ${i} months`;function xm(i,e,t,n={}){let s=Math.min(window.devicePixelRatio||1,2),r=i.clientWidth||340,a=i.clientHeight||210;i.width=r*s,i.height=a*s;let l=i.getContext("2d");l.scale(s,s),l.clearRect(0,0,r,a);let o=getComputedStyle(document.documentElement),c=o.getPropertyValue("--ink").trim()||"#f6ead0",h=o.getPropertyValue("--accent").trim()||"#c9a65b",u=n.scale||1,d=e.map(T=>({date:T.date,v:T[t]*u})).filter(T=>Number.isFinite(T.v)),f=44,p=12,y=12,g=24;if(l.font='12px "Alegreya Sans", system-ui, sans-serif',d.length<2){l.fillStyle=c,l.globalAlpha=.7,l.fillText("The chart fills in as months pass.",f,a/2);return}let m=Math.min(...d.map(T=>T.v)),v=Math.max(...d.map(T=>T.v));n.band&&(m=Math.min(m,n.band[0]),v=Math.max(v,n.band[1]));let _=n.minSpan||1;if(v-m<_){let T=(v+m)/2;m=T-_/2,v=T+_/2}let b=(v-m)*.1;m-=b,v+=b;let A=T=>f+T/(d.length-1)*(r-f-p),M=T=>y+(1-(T-m)/(v-m))*(a-y-g);n.band&&(l.fillStyle=h,l.globalAlpha=.22,l.fillRect(f,M(n.band[1]),r-f-p,M(n.band[0])-M(n.band[1])),l.globalAlpha=1);let I=aw((v-m)/4);l.strokeStyle=c,l.fillStyle=c,l.lineWidth=1,l.textAlign="right",l.textBaseline="middle";for(let T=Math.ceil(m/I)*I;T<=v;T+=I)l.globalAlpha=Math.abs(T)<1e-9?.55:.14,l.beginPath(),l.moveTo(f,M(T)),l.lineTo(r-p,M(T)),l.stroke(),l.globalAlpha=.8,l.fillText(ow(T,I),f-6,M(T));l.textAlign="center",l.textBaseline="alphabetic";let C=d.length/12,w=C>24?10:C>10?5:C>5?2:1;d.forEach((T,R)=>{!T.date.endsWith("-01")||+T.date.slice(0,4)%w||(l.globalAlpha=.14,l.beginPath(),l.moveTo(A(R),y),l.lineTo(A(R),a-g),l.stroke(),l.globalAlpha=.8,l.fillText(T.date.slice(0,4),A(R),a-7))}),l.globalAlpha=1,l.strokeStyle=c,l.lineWidth=2,l.lineJoin="round",l.beginPath(),d.forEach((T,R)=>R?l.lineTo(A(R),M(T.v)):l.moveTo(A(R),M(T.v))),l.stroke();let x=d[d.length-1];l.fillStyle=h,l.beginPath(),l.arc(A(d.length-1),M(x.v),4,0,Math.PI*2),l.fill()}function aw(i){let e=Math.pow(10,Math.floor(Math.log10(i))),t=i/e;return(t>5?10:t>2?5:t>1?2:1)*e}var ow=(i,e)=>(i<0?"\u2212":"")+Math.abs(i).toFixed(e<1?e<.1?2:1:0);var Gu=[{id:"off",label:"Map"},{id:"unemployment",label:"Jobs",title:"Unemployment rate",get:i=>i.unemployment,show:i=>Ou(i,1)+"% unemployed",minSpan:.8,lowGood:!0},{id:"gsp",label:"Growth",title:"State growth this quarter",get:i=>i.gsp,show:i=>Cr(i,1,"%")+" growth",minSpan:1},{id:"housing",label:"Housing",title:"Median dwelling price",get:i=>i.medianPrice,show:i=>"$"+Math.round(i)+"k median home",minSpan:300,neutral:!0},{id:"rain",label:"Rain",title:"Rainfall against normal",get:i=>i.weather.rainfallAnomaly,show:i=>i>.25?"Wetter than usual":i<-.25?"Drier than usual":"Normal rain",fixed:[-1,1],rain:!0}],Ec={good:["#2f7f8f","#e8d9b8","#8f2a3a"],neutral:["#e8d9b8","#c9a65b","#7a1f2a"],rain:["#b5532d","#e8d9b8","#23406b"]},vm=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));function lw(i,e){e=Math.max(0,Math.min(1,e));let t=vm(i[e<.5?0:1]),n=vm(i[e<.5?1:2]),s=e<.5?e*2:e*2-2+1;return"#"+t.map((r,a)=>Math.round(r+(n[a]-r)*s).toString(16).padStart(2,"0")).join("")}var Tc=class{constructor(e){this.oz=e,this.id="off",this.base={colours:{...e.S.palette.stateColours},wash:e.S.terrain.stateWash},this.vals={};let t=Object.fromEntries(e.G.states.map(n=>[n.name.toUpperCase(),n.code]));for(let n of document.querySelectorAll("#labels .lbl-state")){let s=t[n.textContent.trim()];if(!s)continue;let r=document.createElement("span");r.className="lbl-val",r.hidden=!0,n.appendChild(r),this.vals[s]=r}}set(e,t){this.id=e,this.update(t,!0)}update(e,t=!1){let n=Gu.find(h=>h.id===this.id),s=this.oz.S;if(!n||n.id==="off"){if(t){Object.assign(s.palette.stateColours,this.base.colours),s.terrain.stateWash=this.base.wash;for(let h of Object.values(this.vals))h.hidden=!0;this.oz.recolour()}return}let r=Object.keys(e.states),a=r.map(h=>n.get(e.states[h])),l=Math.min(...a),o=Math.max(...a);if(n.fixed)[l,o]=n.fixed;else if(o-l<n.minSpan){let h=(o+l)/2;l=h-n.minSpan/2,o=h+n.minSpan/2}let c=n.rain?Ec.rain:n.neutral?Ec.neutral:n.lowGood?Ec.good:[...Ec.good].reverse();r.forEach((h,u)=>{s.palette.stateColours[h]=lw(c,(a[u]-l)/(o-l)),this.vals[h]&&(this.vals[h].textContent=n.show(a[u]),this.vals[h].hidden=!1)}),s.terrain.stateWash=.5,this.oz.recolour()}};var cw=63,hw="\u2212",_m=(i,e)=>(i<0?hw:"")+Math.abs(i).toLocaleString("en-AU",{minimumFractionDigits:e.dp,maximumFractionDigits:e.dp})+(e.unit||""),Ac=class{constructor(e){this.root=e,this.cells={},this.timer=null,this.idle=null,this.calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}reset(e){clearInterval(this.timer),clearInterval(this.idle),li(this.root),this.cells={},cn(this.root,ne("div",{class:"mk-tag",title:"Month-end values are the economy's own. The daily moves between them, and the share index, are illustrative."},"Markets"));for(let t of e.markets()){let n=ne("span",{class:"mk-v",text:_m(t.to,t)}),s=ne("span",{class:"mk-c"}),r=ne("canvas",{class:"mk-s",width:96,height:32,"aria-hidden":"true"}),a=ne("div",{class:"mk",title:t.title},ne("span",{class:"mk-k",text:t.label}),n,s,r);cn(this.root,a),this.cells[t.key]={t,cell:a,val:n,chg:s,spark:r,hist:[t.from,t.to],shown:t.to,open:t.from},this._paint(this.cells[t.key],t.to,0)}this._idle()}play(e,t){clearInterval(this.timer),clearInterval(this.idle);let n=e.markets(),s=n[0].path.length;for(let l of n){let o=this.cells[l.key];o&&(o.open=l.from,o.t=l)}let r=l=>{for(let o of n){let c=this.cells[o.key];c&&this._tick(c,o.path[l])}};if(this.calm||t<150){for(let l=0;l<s;l++)r(l);this._idle();return}let a=0;this.timer=setInterval(()=>{r(a++),a>=s&&(clearInterval(this.timer),this._idle())},Math.max(16,t*.9/s))}_idle(){clearInterval(this.idle),!this.calm&&(this.idle=setInterval(()=>{let e=Object.keys(this.cells),t=this.cells[e[Math.floor(Math.random()*e.length)]],n=t.hist[t.hist.length-1],s=(t.t.abs?t.t.vol*10:t.t.vol*Math.abs(n))*.25*(Math.random()*2-1);this._paint(t,t.shown===n?n+s:n,t.shown===n?s:n-t.shown,!1)},700))}_tick(e,t){let n=t-e.shown;e.hist.push(t),e.hist.length>cw&&e.hist.shift(),this._paint(e,t,n,!0)}_paint(e,t,n,s=!0){e.shown=t,e.val.textContent=_m(t,e.t);let r=e.t.abs?t-e.open:(t/e.open-1)*100,a=Math.abs(r)<(e.t.abs?.005:.05);e.chg.textContent=a?"\u2013":(r>0?"\u25B2":"\u25BC")+Math.abs(r).toFixed(e.t.abs?2:1)+(e.t.abs?"":"%"),e.chg.className="mk-c "+(a?"":r>0?"up":"down"),n&&!this.calm&&(e.cell.classList.remove("flash-up","flash-down"),e.cell.offsetWidth,e.cell.classList.add(n>0?"flash-up":"flash-down")),s&&this._spark(e)}_spark(e){let t=e.spark.getContext("2d"),n=e.spark.width,s=e.spark.height,r=e.hist;if(t.clearRect(0,0,n,s),r.length<2)return;let a=Math.min(...r),l=Math.max(...r);l-a<1e-9&&(l+=1,a-=1);let o=u=>2+u/(r.length-1)*(n-6),c=u=>3+(1-(u-a)/(l-a))*(s-6),h=getComputedStyle(document.documentElement);t.strokeStyle=(r[r.length-1]>=r[0]?h.getPropertyValue("--good"):h.getPropertyValue("--bad")).trim()||"#fff",t.lineWidth=2,t.lineJoin="round",t.beginPath(),r.forEach((u,d)=>d?t.lineTo(o(d),c(u)):t.moveTo(o(d),c(u))),t.stroke(),t.fillStyle=t.strokeStyle,t.beginPath(),t.arc(o(r.length-1),c(r[r.length-1]),2.5,0,Math.PI*2),t.fill()}};var bm="ozbot.hub.autosave.v1",Rc=[{label:"1\xD7",ms:3e3},{label:"2\xD7",ms:1200},{label:"4\xD7",ms:400}],zu=[{key:"cash",label:"Cash rate",get:i=>i.national.cash,show:i=>Mt(i,2),d:2,title:"Reserve Bank cash rate",minSpan:1},{key:"cpi",label:"Inflation",get:i=>i.national.cpi,show:i=>Mt(i),title:"Inflation over the year (CPI), with the 2 to 3% target",band:[2,3],minSpan:2},{key:"unemployment",label:"Unemployment",get:i=>i.national.unemployment,show:i=>Mt(i),title:"Unemployment rate",minSpan:1},{key:"gdpGrowth",label:"Growth",get:i=>i.national.gdpGrowth,show:i=>Mt(i),title:"Real GDP growth over the year",minSpan:2},{key:"wageGrowth",label:"Wages",get:i=>i.national.wageGrowth,show:i=>Mt(i),title:"Wage growth over the year",minor:!0,minSpan:2},{key:"mortgageRate",label:"Mortgage rate",get:i=>i.national.mortgageRate,show:i=>Mt(i,2),d:2,title:"Variable mortgage rate",minor:!0,minSpan:1},{key:"dwellingPrices",label:"House prices",get:i=>i.national.dwellingPriceYoY,show:i=>Cr(i,1,"%"),title:"Dwelling price index (start of 2027 is about 100)",noDelta:!0,minor:!0,minSpan:10},{key:"aud",label:"Dollar",get:i=>i.national.aud,show:i=>pm(i),title:"Australian dollar in US cents",scale:100,d:1,minSpan:5},{key:"budgetGDP",label:"Budget balance",get:i=>i.budget.budgetGDP,show:i=>Mt(i),title:"Budget balance, % of GDP (below zero is a deficit)",minSpan:2},{key:"debtGDP",label:"Govt debt",get:i=>i.budget.debtGDP,show:i=>Mt(i,0),title:"Commonwealth gross debt, % of GDP",d:0,minSpan:5}],uw=Object.fromEntries(zu.map(i=>[i.key,i]));function Mm(i){let e=B=>document.getElementById(B),t={top:e("topbar"),seats:e("seats"),drawer:e("drawer"),side:e("side"),bottom:e("bottombar"),welcome:e("welcome"),toast:e("hubToast")},n={game:null,playing:!1,speed:0,timer:null,drawer:null,side:null,lens:"off",menu:!1,events:!1,draftRate:null,draftFiscal:{},dragging:!1,lastNews:null},s=new Tc(i),r=new Ac(e("markets"));function a(B,pe=3200){t.toast.textContent=B,t.toast.style.opacity=1,clearTimeout(a.t),a.t=setTimeout(()=>t.toast.style.opacity=0,pe)}let l=()=>n.game.snap,o=()=>n.game.gate();function c(){try{localStorage.setItem(bm,JSON.stringify(n.game.serialize()))}catch{}}function h(){try{let B=localStorage.getItem(bm);return B?JSON.parse(B):null}catch{return null}}function u(B){n.playing=B,clearTimeout(n.timer),B?n.timer=setTimeout(d,Rc[n.speed].ms):n.game&&c(),J()}function d(){f()&&n.playing&&(n.timer=setTimeout(d,Rc[n.speed].ms))}function f(){let B=n.game.step();if(B.blocked)return n.playing=!1,clearTimeout(n.timer),_(B.blocked.seat),a(B.blocked.seat==="rba"?"The Reserve Bank Board is meeting. The Governor's decision is needed.":"It is Budget time. The Treasurer's decision is needed."),$(),!1;B.news.length&&(n.lastNews=B.news.filter(Te=>Te.major).pop()||B.news[B.news.length-1]),l().seats.pendingCash===null&&(n.draftRate=null),p(),r.play(n.game,n.playing?Rc[n.speed].ms:1400),l().monthInQuarter===2&&c();let pe=o();return pe&&n.playing&&(n.playing=!1,clearTimeout(n.timer),_(pe.seat)),$(),!0}function p(){let B=l();i.S.lighting.autoTime=!1,i.S.lighting.month=+B.date.slice(5),n.lens==="off"?i.recolour():s.update(B)}function y(){let B=l(),pe=B.season[0].toUpperCase()+B.season.slice(1);cn(li(t.top),ne("div",{id:"brand"},ne("div",{class:"date",text:n.game.dateLabel}),ne("div",{class:"sub",text:`${pe} \xB7 ${B.financialYear} financial year`})),ne("div",{id:"inds"},zu.map(Te=>{let k=Te.get(B),ee=Te.noDelta?0:n.game.delta(Te.key)*(Te.scale||1),te=Te.d??1,Z=Math.abs(ee)>=.5*Math.pow(10,-te);return ne("button",{class:"ind"+(Te.minor?" minor":"")+(n.side?.type==="chart"&&n.side.key===Te.key?" sel":""),title:Te.title+". Click for the chart.",onclick:()=>R({type:"chart",key:Te.key})},ne("span",{class:"k",text:Te.label}),ne("span",{class:"v"},Te.show(k),Z?ne("span",{class:"d",text:(ee>0?"\u25B2":"\u25BC")+Math.abs(ee).toFixed(te)}):null))})),ne("button",{id:"menuBtn","aria-expanded":n.menu?"true":"false",onclick:()=>{n.menu=!n.menu,g()}},"MENU")),g()}function g(){if(document.getElementById("menu")?.remove(),!n.menu)return;let B=(pe,Te)=>ne("button",{onclick:()=>{n.menu=!1,g(),Te()}},pe);cn(document.body,ne("div",{id:"menu",class:"hub"},B("New game",()=>ce(!0)),B("Save to a file",be),B("Load from a file",oe),B(document.body.classList.contains("show-style")?"Hide map style sliders":"Map style sliders",()=>document.body.classList.toggle("show-style")),B(document.body.classList.contains("show-fps")?"Hide frame rate":"Show frame rate",()=>document.body.classList.toggle("show-fps")),B("How to move the map",()=>{let pe=document.getElementById("help");pe.style.display=pe.style.display==="none"?"":"none"})))}function m(){let B=l(),pe=o(),Te=B.calendar.rbaMeetingIn,k=(te,Z,Q,le)=>ne("button",{class:"seat"+(pe?.seat===te?" wait":"")+(n.drawer===te?" open":""),onclick:()=>n.drawer===te?b():_(te)},ne("div",{class:"who",text:Z}),ne("span",{class:"mode"+(Q==="player"?" you":""),text:Q==="player"?"You":"Autopilot"}),le.map(de=>ne("div",{class:"line",text:de}))),ee=B.seats.pendingCash;cn(li(t.seats),k("rba","Reserve Bank",B.seats.rba,[`Cash rate ${Mt(B.national.cash,2)}. The Board meets ${Sc(Te)}.`,B.seats.rba==="player"?ee===null?pe?.seat==="rba"?"Your decision is needed.":"No decision lodged yet.":`Your decision: ${Mt(ee,2)}.`:`${fi[B.seats.rbaStance].label} Board.`]),k("treasurer","Treasury",B.seats.treasurer,[`Budget ${v(B.budget.budgetGDP)}. Debt ${Mt(B.budget.debtGDP,0)} of GDP.`,B.seats.treasurer==="player"?pe?.seat==="treasurer"?"Your Budget is needed.":B.budget.pendingBudget?"Budget measures start on 1 July.":"Budget in May. Emergency measures any time.":`${cs[B.seats.treasurerStyle].label} Treasurer.`]))}let v=B=>Math.abs(B)<.05?"in balance":`${B<0?"deficit":"surplus"} ${Mt(Math.abs(B))} of GDP`;function _(B){n.drawer=B,m(),A()}function b(){n.drawer=null,m(),A()}function A(){t.drawer.hidden=!n.drawer,n.drawer&&cn(li(t.drawer),n.drawer==="rba"?x():T())}let M=(B,pe)=>ne("div",{class:"head"},ne("h2",{text:B}),ne("button",{class:"x","aria-label":"Close",onclick:pe},"\xD7")),I=(B,pe,Te)=>ne("div",{class:"seg",role:"group","aria-label":"Who holds this seat"},ne("button",{class:pe==="auto"?"on":"",onclick:()=>{n.game.setSeat(B,"auto"),$()}},"Autopilot"),ne("button",{class:pe==="player"?"on":"",onclick:()=>{n.game.setSeat(B,"player"),$()}},Te)),C=(B,pe=5)=>{let Te=n.game.news(0).filter(k=>k.kind===B).slice(-pe).reverse();return Te.length?ne("ul",{class:"log"},Te.map(w)):ne("p",{class:"dim small",text:"Nothing yet."})},w=B=>ne("li",null,ne("div",{class:"when",text:`${gm(B.date)} \xB7 ${B.source}`}),ne("div",{class:"hl",text:B.headline}),B.why?ne("div",{class:"why",text:B.why}):null);function x(){let B=l(),pe=o(),Te=B.seats.rba,k=n.game.rbaAdvice(),ee=B.national.cash,te=ym(B.date,k.meetingIn),Z=[M("Reserve Bank of Australia",b),I("rba",Te,"You are Governor"),ne("h3",{text:"Cash rate"}),ne("div",{class:"big",text:Mt(ee,2)}),ne("div",{class:"kv",style:"margin-top:10px"},ne("span",{text:"Inflation (target 2 to 3%)"}),ne("span",{class:"v",text:Mt(B.national.cpi)}),ne("span",{text:"Underlying inflation"}),ne("span",{class:"v",text:Mt(B.national.underlying)}),ne("span",{text:"Unemployment"}),ne("span",{class:"v",text:Mt(B.national.unemployment)}),ne("span",{text:"Growth over the year"}),ne("span",{class:"v",text:Mt(B.national.gdpGrowth)}),ne("span",{text:"Next Board meeting"}),ne("span",{class:"v",text:`${te} (${Sc(k.meetingIn)})`}))];if(Te==="auto")Z.push(ne("h3",{text:"The autopilot Board"}),ne("div",{class:"row"},ne("label",{for:"stance",text:"Leaning"}),ne("select",{id:"stance",onchange:Q=>{n.game.setRbaStance(Q.target.value),$()}},Object.entries(fi).map(([Q,le])=>ne("option",{value:Q,selected:Q===B.seats.rbaStance},le.label)))),ne("p",{class:"dim small",text:`A ${fi[B.seats.rbaStance].label.toLowerCase()} Board ${fi[B.seats.rbaStance].note}.`}),ne("div",{class:"advice"},ne("div",{text:`Likely in ${te}: ${k.change>.001?"a rise":k.change<-.001?"a cut":"no change"}, to ${Mt(k.rate,2)}.`}),ne("div",{class:"dim small",text:k.why})));else{let Q=n.draftRate??B.seats.pendingCash??ee,le=Q-ee,de=ke=>ne("button",{onclick:()=>{n.draftRate=Math.max(.1,Math.min(15,+(Q+ke).toFixed(2))),A()}},Cr(ke,2)),_e=B.seats.pendingCash;Z.push(pe?.seat==="rba"?ne("div",{class:"ask",text:`The Board meets in ${te}. Set the cash rate, then confirm, and the clock can move on.`}):null,ne("h3",{text:`Your decision for the ${te} meeting`}),ne("div",{class:"rate"},de(-.25),de(-.05),ne("div",{class:"big",id:"draftRate",text:Mt(Q,2)}),de(.05),de(.25)),ne("p",{class:"small",text:Math.abs(le)<.001?"No change from today's rate.":`${le>0?"A rise":"A cut"} of ${Math.abs(le).toFixed(2)} points from ${Mt(ee,2)}.`}),ne("div",{class:"advice"},ne("div",{text:`Staff advice: ${Mt(k.rate,2)}.`}),ne("div",{class:"dim small",text:k.why})),ne("div",{class:"row"},ne("button",{class:"primary",id:"confirmRate",onclick:()=>{let ke=n.game.decideRate(Q);n.draftRate=null,a(`Decision lodged for ${te}: ${Mt(ke,2)}.`),$()}},_e!==null&&Math.abs(_e-Q)<.001?"Decision lodged":"Confirm decision"),ne("button",{onclick:()=>{n.draftRate=k.rate,A()}},"Use staff advice"),ne("button",{onclick:()=>{n.draftRate=ee,A()}},"Hold")),_e!==null?ne("p",{class:"dim small",text:`Lodged: ${Mt(_e,2)}. You can change it until the meeting.`}):null)}return Z.push(ne("h3",{text:"Recent decisions"}),C("rba")),Z}function T(){let B=l(),pe=o(),Te=B.seats.treasurer,k=B.budget,ee=[M("The Treasury",b),I("treasurer",Te,"You are Treasurer"),ne("h3",{text:"The books"}),ne("div",{class:"kv"},ne("span",{text:"Budget balance"}),ne("span",{class:"v",text:Mt(k.budgetGDP)+" of GDP"}),ne("span",{text:"Revenue"}),ne("span",{class:"v",text:Mt(k.revenueGDP)+" of GDP"}),ne("span",{text:"Spending"}),ne("span",{class:"v",text:Mt(k.spendingGDP)+" of GDP"}),ne("span",{text:"Government debt"}),ne("span",{class:"v",text:Mt(k.debtGDP)+" of GDP"}))];if(Te==="auto")ee.push(ne("h3",{text:"The autopilot Treasurer"}),ne("div",{class:"row"},ne("label",{for:"style",text:"Style"}),ne("select",{id:"style",onchange:te=>{n.game.setTreasurerStyle(te.target.value),$()}},Object.entries(cs).map(([te,Z])=>ne("option",{value:te,selected:te===B.seats.treasurerStyle},Z.label)))),ne("p",{class:"dim small",text:"Brings down a Budget each May that starts on 1 July, and sends emergency help when the economy shrinks sharply."}));else{let H=function(){let P=de();ke.disabled=!P,S.disabled=!Object.keys(n.draftFiscal).length,te||(We.disabled=!P)},te=pe?.seat==="treasurer",Z=n.game.fiscal(),Q=P=>n.draftFiscal[P.key]??P.pending??P.current,le=(P,X)=>P.signed?Cr((X-P.base)*P.scale,1,"% of GDP"):Mt(X*P.scale,1),de=()=>Z.some(P=>Math.abs(Q(P)-(P.pending??P.current))>=P.step/2);ee.push(te?ne("div",{class:"ask",text:"It is Budget time. Set your measures and deliver the Budget, or leave things as they are. Budget measures start on 1 July."}):null,ne("h3",{text:"Your measures"}),Z.map(P=>{let X=ne("span",{class:"val",text:le(P,Q(P))}),q=ne("div",{class:"note"}),ue=()=>{let he=Q(P),we=[`Now ${le(P,P.current)}.`];P.pending!==null&&we.push(`From 1 July ${le(P,P.pending)}.`),cn(li(q),we.join(" "),Math.abs(he-(P.pending??P.current))>=P.step/2?ne("span",{class:"chg",text:` Your change: ${le(P,he)}.`}):"")};return ue(),ne("div",{class:"lever"},ne("div",{class:"top"},ne("label",{class:"name",for:"lv-"+P.key,text:P.label}),X),ne("input",{type:"range",id:"lv-"+P.key,min:P.min,max:P.max,step:P.step,value:Q(P),onpointerdown:()=>n.dragging=!0,onpointerup:()=>n.dragging=!1,oninput:he=>{n.draftFiscal[P.key]=+he.target.value,X.textContent=le(P,+he.target.value),ue(),H()}}),ne("div",{class:"dim small",text:P.hint}),q)}));let _e=P=>{let X=Object.fromEntries(Z.map(ue=>[ue.key,Q(ue)])),q=n.game.decideFiscal(X,P);n.draftFiscal={},a(q.length?P==="budget"?"Budget measures announced. They start on 1 July.":"Measures announced. They start this month.":"No changes made."),$()},ke=ne("button",{id:"fiscalNow",onclick:()=>_e("now")},"Start now"),We=ne("button",{id:"fiscalBudget",class:te?"primary":"",onclick:()=>_e("budget")},te?"Deliver the Budget":"Hold for 1 July"),E=te?ne("button",{id:"fiscalPass",onclick:()=>{n.game.passBudget(),n.draftFiscal={},a("The Budget leaves settings as they are."),$()}},"No changes"):null,S=ne("button",{onclick:()=>{n.draftFiscal={},A()}},"Reset");H(),ee.push(ne("div",{class:"row"},We,ke,E,S),ne("p",{class:"dim small",text:'"Start now" is for emergencies and takes effect this month. Income tax scales, excise and named programmes come later.'}))}return ee.push(ne("h3",{text:"Recent announcements"}),C("treasury")),ee}function R(B){n.side=B,U(),y()}function L(){n.side?.type==="site"&&(i.markers.selected=null),n.side=null,U(),y()}function U(){if(t.side.hidden=!n.side,!!n.side)if(li(t.side),n.side.type==="site")cn(t.side,F(n.side.id));else if(n.side.type==="news")cn(t.side,M("News",L),ne("ul",{class:"log"},n.game.news(0).slice(-60).reverse().map(w)),n.game.news(0).length?null:ne("p",{class:"dim",text:"No news yet. Press Play."}));else{let B=uw[n.side.key],pe=ne("canvas",{class:"chart",role:"img","aria-label":B.title});cn(t.side,M(B.label,L),ne("p",{class:"dim small",text:B.title+"."}),pe,ne("div",{class:"tabs"},zu.map(Te=>ne("button",{class:Te.key===B.key?"on":"",onclick:()=>R({type:"chart",key:Te.key})},Te.label)))),xm(pe,n.game.history,B.key,{band:B.band,scale:B.scale,minSpan:B.minSpan})}}let N={ironOre:"Iron ore",coal:"Coal",lng:"LNG",gold:"Gold",lithium:"Lithium",wheat:"Wheat",barley:"Barley",beef:"Beef",lamb:"Lamb",wool:"Wool",cotton:"Cotton",wineBulk:"Bulk wine",oil:"Oil"},G=B=>Math.abs(B-100)<.5?"normal":`${Math.abs(B-100).toFixed(0)}% ${B>100?"above":"below"} normal`,W=(B,pe)=>pe[B<.33?0:B<.66?1:2];function F(B){let pe=n.game.site(B),Te=Ar[B],k=tn[B],ee=pe.region.weather,te=[],Z=(Q,le)=>te.push(ne("span",{text:Q}),ne("span",{class:"v",text:le}));Z("Borrowing rate",Mt(pe.costs.financeRate,2)),Z("Wage growth",Mt(pe.costs.wageGrowth)),Z(`Unemployment in ${pe.region.state}`,Mt(pe.region.unemployment)),Z("Local confidence",`${Math.round(pe.region.localConfidence)} (100 is normal)`);for(let[Q,le]of Object.entries(pe.commodity))Z(`${N[Q]||Q} price`,G(le));return Z("Rain",ee.rainfallAnomaly>.25?"Wetter than usual":ee.rainfallAnomaly<-.25?"Drier than usual":"About normal"),Z("Soil moisture",W(ee.soilMoisture,["Dry","Fair","Good"])),ee.fireDanger>.05&&Z("Fire danger",W(ee.fireDanger,["Low","High","Extreme"])),ee.cycloneRisk>.05&&Z("Cyclone risk",W(ee.cycloneRisk,["Low","Raised","High"])),"snowDepth"in ee&&Z("Snow",ee.snowDepth<.05?"None":W(ee.snowDepth,["Thin cover","Good cover","Deep"])),pe.costs.waterAllocation&&Z("Murray water allocation",`${Math.round(pe.costs.waterAllocation.murray)}%`),(k.kind==="hospitality"||k.kind==="developer")&&Z("Visitors",G(pe.region.tourism.domestic)),[M(`${Te.icon} ${k.title}`,L),ne("p",{class:"dim",text:`${k.town}, ${k.area} (${k.state}). ${Te.what}.`}),ne("h3",{text:`What this business faces in ${n.game.dateLabel}`}),ne("div",{class:"kv"},te),pe.shocks.length?[ne("h3",{text:"Events under way"}),ne("ul",{class:"log"},pe.shocks.map(Q=>ne("li",null,ne("div",{class:"hl",text:Q.title}),ne("div",{class:"why",text:`${Q.severity[0].toUpperCase()+Q.severity.slice(1)}, ${Q.stage}.`}))))]:null,ne("h3",{text:"Play this business"}),ne("button",{disabled:!0},"Enter"),ne("p",{class:"dim small",text:`Not connected yet. It opens in milestone ${Te.milestone}. Until then it runs on its baseline and the numbers above are what it will be handed each month.`})]}window.addEventListener("oz:site",B=>{B.detail?R({type:"site",id:B.detail.id}):n.side?.type==="site"&&(n.side=null,U())});function J(){if(!n.game)return;let B=o(),pe=l(),Te=n.game.comingUp()[0],k=n.lastNews;cn(li(t.bottom),ne("button",{id:"play",class:"primary",title:"Space",onclick:()=>B?_(B.seat):u(!n.playing)},B?"Decide":n.playing?"\u275A\u275A Pause":"\u25B6 Play"),ne("button",{id:"step",title:"Advance one month",disabled:n.playing,onclick:()=>f()},"+1 month"),ne("div",{class:"seg",role:"group","aria-label":"Speed"},Rc.map((ee,te)=>ne("button",{class:te===n.speed?"on":"",onclick:()=>{n.speed=te,n.playing?u(!0):J()}},ee.label))),ne("div",{id:"next",text:B?B.seat==="rba"?"Waiting for the Governor":"Waiting for the Treasurer":`${Te.label} ${Sc(Te.inMonths)}`+(pe.provisional?"":" \xB7 quarter confirmed")}),ne("button",{id:"ticker",title:"Open the news",onclick:()=>n.side?.type==="news"?L():R({type:"news"})},k?[ne("span",{class:"src",text:k.source}),k.headline]:ne("span",{class:"dim",text:"News appears here as the months pass."})),ne("div",{class:"seg",role:"group","aria-label":"Map lens"},Gu.map(ee=>ne("button",{class:ee.id===n.lens?"on":"",title:ee.title||"The painted map",onclick:()=>{n.lens=ee.id,s.set(ee.id,l()),J()}},ee.label))),ne("button",{id:"eventsBtn","aria-expanded":n.events?"true":"false",onclick:()=>{n.events=!n.events,ae()}},"Events")),ae()}function ae(){document.getElementById("events")?.remove(),n.events&&cn(document.body,ne("div",{id:"events",class:"hub"},ne("div",{class:"dim small",text:"Set off an event to test the economy. Random events arrive in a later milestone."}),Bu.map(B=>ne("button",{onclick:()=>{let pe=n.game.triggerEvent(B.id);n.events=!1,a(`${pe.title} begins next month.`),$()}},B.label))))}function ce(B){u(!1);let pe=k=>{ye({seats:k}),t.welcome.hidden=!0},Te=(k,ee,te)=>ne("button",{onclick:()=>pe(te)},ne("span",{class:"t",text:k}),ne("span",{class:"s",text:ee}));cn(li(t.welcome),ne("div",{class:"card",role:"dialog","aria-label":"Start a game"},ne("h1",{text:"OzBot"}),ne("p",{text:"Australia, January 2027. The cash rate is 4.85%, inflation is close to 4% and unemployment is 4.8%. Choose your seat. You can swap seats at any time."}),ne("div",{class:"choices"},Te("Reserve Bank Governor","Set the cash rate at eight meetings a year. An autopilot Treasurer runs the Budget.",{rba:"player",treasurer:"auto"}),Te("Treasurer","Bring down the Budget each May and act in emergencies. An autopilot Board sets rates.",{rba:"auto",treasurer:"player"}),Te("Both seats","Run rates and the Budget together.",{rba:"player",treasurer:"player"}),Te("Observe","Both seats on autopilot. Watch the economy run.",{rba:"auto",treasurer:"auto"})),B?ne("div",{class:"row",style:"margin-top:14px"},ne("button",{onclick:()=>t.welcome.hidden=!0},"Back to my game")):null)),t.welcome.hidden=!1}function ye(B){let pe=B.seed??Date.now()%1e6;Ne(new Ns({seed:pe,seats:B.seats})),c()}function Ne(B){clearTimeout(n.timer),Object.assign(n,{game:B,playing:!1,drawer:null,side:null,draftRate:null,draftFiscal:{},lastNews:B.news(0).filter(Te=>Te.major).pop()||null}),i.markers.selected=null,r.reset(B),p(),$();let pe=o();pe&&_(pe.seat)}function be(){let B=ne("a",{href:URL.createObjectURL(new Blob([JSON.stringify(n.game.serialize())],{type:"application/json"})),download:`ozbot-${l().date}.json`});B.click(),setTimeout(()=>URL.revokeObjectURL(B.href),2e3),a("Game saved to your downloads folder.")}function oe(){let B=ne("input",{type:"file",accept:".json,application/json"});B.addEventListener("change",async()=>{try{Ne(Ns.load(JSON.parse(await B.files[0].text()))),c(),a(`Loaded. It is ${n.game.dateLabel}.`)}catch{a("That file is not an OzBot save this version can read.")}}),B.click()}function $(){y(),m(),n.dragging||A(),U(),J()}window.addEventListener("keydown",B=>{let pe=B.target instanceof HTMLInputElement||B.target instanceof HTMLSelectElement||B.target instanceof HTMLTextAreaElement,Te=B.key.toLowerCase();if(Te==="h"||Te==="t"){B.stopPropagation();return}if(!(pe||!n.game||!t.welcome.hidden)){if(B.key===" "&&!(B.target instanceof HTMLButtonElement)){B.preventDefault();let k=o();k?_(k.seat):u(!n.playing)}B.key==="Escape"&&(n.menu||n.events?(n.menu=n.events=!1,g(),ae()):n.side?L():n.drawer&&b())}},!0),window.addEventListener("beforeunload",()=>{n.game&&c()}),window.addEventListener("resize",()=>{n.side?.type==="chart"&&U()});let ie=new URLSearchParams(location.search),xe=ie.has("new")?null:h(),De=!1;if(xe)try{Ne(Ns.load(xe)),De=!0,a(`Welcome back. It is ${n.game.dateLabel}. Press Play to carry on.`,5e3)}catch{}De||(Ne(new Ns({seed:+ie.get("seed")||2027})),ce(!1)),window.hub={st:n,strip:r,get game(){return n.game},step:f,setPlaying:u,openDrawer:_,openSide:R,newGame:ye,renderAll:$,lens:s}}if(window.oz&&window.oz.ready)try{Mm(window.oz)}catch(i){console.error(i);let e=document.getElementById("loading");e.style.display="grid",e.textContent="The hub could not start: "+i.message}})();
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
