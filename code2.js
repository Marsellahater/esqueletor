gdjs.game_32overCode = {};
gdjs.game_32overCode.localVariables = [];
gdjs.game_32overCode.idToCallbackMap = new Map();
gdjs.game_32overCode.GDcloud_95951Objects1= [];
gdjs.game_32overCode.GDcloud_95951Objects2= [];
gdjs.game_32overCode.GDSmallGreenButtonObjects1= [];
gdjs.game_32overCode.GDSmallGreenButtonObjects2= [];
gdjs.game_32overCode.GDSkeletonObjects1= [];
gdjs.game_32overCode.GDSkeletonObjects2= [];
gdjs.game_32overCode.GDCheckerboard_9595blockObjects1= [];
gdjs.game_32overCode.GDCheckerboard_9595blockObjects2= [];
gdjs.game_32overCode.GDBuff_9595Arrow_95952Objects1= [];
gdjs.game_32overCode.GDBuff_9595Arrow_95952Objects2= [];
gdjs.game_32overCode.GDSpinning_9595BoneObjects1= [];
gdjs.game_32overCode.GDSpinning_9595BoneObjects2= [];
gdjs.game_32overCode.GDGrave_95951Objects1= [];
gdjs.game_32overCode.GDGrave_95951Objects2= [];
gdjs.game_32overCode.GDChevron_9595Arrow_9595RightObjects1= [];
gdjs.game_32overCode.GDChevron_9595Arrow_9595RightObjects2= [];
gdjs.game_32overCode.GDChevron_9595Arrow_9595LeftObjects1= [];
gdjs.game_32overCode.GDChevron_9595Arrow_9595LeftObjects2= [];


gdjs.game_32overCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("SmallGreenButton"), gdjs.game_32overCode.GDSmallGreenButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.game_32overCode.GDSmallGreenButtonObjects1.length;i<l;++i) {
    if ( gdjs.game_32overCode.GDSmallGreenButtonObjects1[i].IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.game_32overCode.GDSmallGreenButtonObjects1[k] = gdjs.game_32overCode.GDSmallGreenButtonObjects1[i];
        ++k;
    }
}
gdjs.game_32overCode.GDSmallGreenButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Escena 1", false);
}
}

}


};

gdjs.game_32overCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.game_32overCode.GDcloud_95951Objects1.length = 0;
gdjs.game_32overCode.GDcloud_95951Objects2.length = 0;
gdjs.game_32overCode.GDSmallGreenButtonObjects1.length = 0;
gdjs.game_32overCode.GDSmallGreenButtonObjects2.length = 0;
gdjs.game_32overCode.GDSkeletonObjects1.length = 0;
gdjs.game_32overCode.GDSkeletonObjects2.length = 0;
gdjs.game_32overCode.GDCheckerboard_9595blockObjects1.length = 0;
gdjs.game_32overCode.GDCheckerboard_9595blockObjects2.length = 0;
gdjs.game_32overCode.GDBuff_9595Arrow_95952Objects1.length = 0;
gdjs.game_32overCode.GDBuff_9595Arrow_95952Objects2.length = 0;
gdjs.game_32overCode.GDSpinning_9595BoneObjects1.length = 0;
gdjs.game_32overCode.GDSpinning_9595BoneObjects2.length = 0;
gdjs.game_32overCode.GDGrave_95951Objects1.length = 0;
gdjs.game_32overCode.GDGrave_95951Objects2.length = 0;
gdjs.game_32overCode.GDChevron_9595Arrow_9595RightObjects1.length = 0;
gdjs.game_32overCode.GDChevron_9595Arrow_9595RightObjects2.length = 0;
gdjs.game_32overCode.GDChevron_9595Arrow_9595LeftObjects1.length = 0;
gdjs.game_32overCode.GDChevron_9595Arrow_9595LeftObjects2.length = 0;

gdjs.game_32overCode.eventsList0(runtimeScene);
gdjs.game_32overCode.GDcloud_95951Objects1.length = 0;
gdjs.game_32overCode.GDcloud_95951Objects2.length = 0;
gdjs.game_32overCode.GDSmallGreenButtonObjects1.length = 0;
gdjs.game_32overCode.GDSmallGreenButtonObjects2.length = 0;
gdjs.game_32overCode.GDSkeletonObjects1.length = 0;
gdjs.game_32overCode.GDSkeletonObjects2.length = 0;
gdjs.game_32overCode.GDCheckerboard_9595blockObjects1.length = 0;
gdjs.game_32overCode.GDCheckerboard_9595blockObjects2.length = 0;
gdjs.game_32overCode.GDBuff_9595Arrow_95952Objects1.length = 0;
gdjs.game_32overCode.GDBuff_9595Arrow_95952Objects2.length = 0;
gdjs.game_32overCode.GDSpinning_9595BoneObjects1.length = 0;
gdjs.game_32overCode.GDSpinning_9595BoneObjects2.length = 0;
gdjs.game_32overCode.GDGrave_95951Objects1.length = 0;
gdjs.game_32overCode.GDGrave_95951Objects2.length = 0;
gdjs.game_32overCode.GDChevron_9595Arrow_9595RightObjects1.length = 0;
gdjs.game_32overCode.GDChevron_9595Arrow_9595RightObjects2.length = 0;
gdjs.game_32overCode.GDChevron_9595Arrow_9595LeftObjects1.length = 0;
gdjs.game_32overCode.GDChevron_9595Arrow_9595LeftObjects2.length = 0;


return;

}

gdjs['game_32overCode'] = gdjs.game_32overCode;
