// From the mine to the ocean: a section in each lesson, and ten more test questions (40 in all).
// A language that is not here yet keeps the test of 30 questions. The pass mark is 80% in both cases (hub.js).
// Sources, read on 26 December 2026.
const SRC=[
 ['NOAA','https://oceanservice.noaa.gov/facts/coral-pollution.html'],
 ['Cambridge University Press','https://www.cambridge.org/core/product/42F39D97A712B599623BB8250D388714'],
 ['Mangrove Action Project','https://mangroveactionproject.org/wp-content/uploads/2024/07/More-Than-Planting-July-2024-1.pdf'],
 ['Frontiers in Marine Science','https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2022.884715/full'],
 ['University of Stirling','https://storre.stir.ac.uk/retrieve/4c81495d-33ca-4b4c-848b-67ea68b366e5/1-s2.0-S2352938524002891-main.pdf']];
const SHELL=['Centre for Food Safety, Hong Kong','https://www.cfs.gov.hk/english/faq/faq_foodprod_shellfish.html'];
export const oceanSrc=[[SRC[0]],[SRC[1],SHELL],[SRC[2]],[SRC[3]],[SRC[4]],[]];
// How many ocean questions in each part, and the right option of each one, the same in every language
export const COUNT=[2,2,2,2,1,1];
export const OCEAN_KEY=[2,1, 0,2, 1,0, 2,1, 0,2];
// know: what to know; doit: one activity, possible far from the coast too. q: [question, options, explanation, first hint, second hint]
export const ocean={
en:{h:'From the mine to the ocean',
intro:'Forty questions, six or seven for each part. Choose an answer to see at once whether it is right. Nothing is saved or sent.',
how:'Each question comes with a hint. Only your first answer counts. If it is wrong, you get a second hint and can try again. With 32 right first answers out of 40 (80% or more), you can make a certificate.',
fail:'You need 32 right first answers for the certificate. Read the parts again, then start again.',
parts:[
{know:['Soil that leaves a bare slope does not disappear. A stream carries it to a river, and most rivers end in the ocean. Some end in a lake or a wetland.','On the coast, mud can bury corals and block the light they need. Keeping soil on the slope protects the reef too.'],
 doit:'On a map, follow the nearest stream with your finger until it ends. Write down where: a lake, a wetland or the ocean.'},
{know:['In 2015 the Fund\u00e3o tailings dam in Brazil broke. The mine waste went down the Doce River for about 700 kilometres, until it reached the ocean.','Oysters and mussels filter the water to feed, and metals can build up inside them. Washing removes only what is on the outside.','The mouth of a river, where fresh water meets the sea, is called an estuary. Many fish and shellfish live there.'],
 doit:'Shake a spoonful of soil in a jar of water, then leave it still. Note how long the water takes to clear, and what stays cloudy. That fine mud is what travels furthest.'},
{know:['Mangroves are trees that live where the tide comes in and out. Their roots hold the mud and shelter young fish.','Before planting mangroves, find out why they died. If the water no longer flows in and out, repair that first: young trees may then come back on their own.','Do not plant them on open mudflats, coral or seagrass. If no young mangroves grow there by themselves, it is probably the wrong place.'],
 doit:'Choose a place without plants near you. Before you plan any planting, list three possible reasons why nothing grows there, and how to check each one.'},
{know:['People far downstream live with what the mine sends them. Fishers and people who gather shellfish have a say too, even far from the site.','In West Africa, most of the people who harvest shellfish in estuaries and mangroves are women. If you meet only the boat owners, you miss them.'],
 doit:'On the map of the stream, mark who uses the water, from the mine to the end of the river. Choose two groups you have not talked with yet.'},
{know:['After heavy rain, a satellite image can show brown water spreading from a river into the sea.','On the coast the tide changes the picture every few hours. Compare images from the same season and the same tide.'],
 doit:'In the Copernicus Browser, find the mouth of a river. Compare one image from the dry season with one from the rainy season, and describe the colour of the water.'},
{know:['The cheapest place to stop mud is on the slope. Once it is in the river or on a reef, it is very hard to take back.','Look in the tender for where the water leaves the site, and who checks it. Barriers against mud must be in place before the ground is opened and before the rains.','On the coast, check the time of the tides before you start, and never walk on the mud alone.'],
 doit:'Read the example tender again. Write down what it says about the water that leaves the site, and one question you would ask before you give a price.'}],
q:[
['Where can the soil that washes off a bare slope end up?',['Only at the bottom of the slope.','In the clouds.','In a river, and then in the ocean.'],'Streams join rivers, and most rivers end in the ocean.','Follow the stream downhill.','Most rivers have the same ending.'],
['What can mud from the land do to a coral reef?',['Feed the corals.','Bury the corals and block the light.','Nothing, because the salt destroys it.'],'Corals need light, and mud can cover them.','Corals need clean, bright water.','What happens under a layer of mud?'],
['In Brazil, in 2015, how far down the river did the mine waste travel after the dam broke?',['About 700 kilometres, to the ocean.','About 7 kilometres, to the next village.','It stayed behind the dam.'],'It followed the Doce River until it reached the ocean.','The waste did not stop in the next village.','It reached the ocean.'],
['Oysters grow where metals enter the water. Does washing them make them safe?',['Yes, with clean water.','Yes, with salt water.','No, washing does not remove the metals inside.'],'Only a laboratory can tell how much metal is in them.','Think of how an oyster feeds.','Washing cleans the outside only.'],
['Mangroves have died in a lagoon. What do you do first?',['Plant new ones the same week.','Find out whether the water still flows in and out.','Build a wall around the lagoon.'],'If the water flows again, young mangroves may come back on their own.','Look for the reason before the remedy.','Mangroves live with the tide.'],
['On an open mudflat, no young mangroves grow by themselves. What does that tell you?',['It is probably the wrong place to plant them.','It is an empty place, ready for planting.','It needs more seed.'],'Mangroves planted on open mudflats often die.','Nature has already done a test there.','Seeds arrive with the tide, but nothing grows.'],
['The mine is far from the sea. Who on the coast has a say?',['Nobody, it is too far.','Only the port authority.','Fishers and shellfish gatherers, if the river brings them the water from the mine.'],'The river joins the two places.','Who lives with the water that arrives?','Follow the river to its end.'],
['On a coast in West Africa, you have met only the boat owners. Who is probably missing?',['Nobody, they speak for everyone.','The women who gather shellfish.','Tourists.'],'There, most shellfish gatherers are women, and they know the mud and the mangroves well.','Not all fishing needs a boat.','Who works in the mangroves at low tide?'],
['You compare two satellite images of a river mouth. What must be the same?',['The season and the tide.','The number of boats.','The day of the week.'],'The tide alone can change the colour of the water in a few hours.','Compare like with like.','What moves the water in and out each day?'],
['When do you put the barriers against mud in place?',['After the first heavy rain.','At the end of the work.','Before the ground is opened and before the rains.'],'Mud is easiest to stop on the slope, before it moves.','Think of what the first rain will carry away.','Afterwards, the mud is already in the river.']]}
};
