const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.Mouse,
		C3.Plugins.Text,
		C3.Plugins.System.Cnds.Every,
		C3.Plugins.System.Exps.random,
		C3.Plugins.System.Acts.CreateObject,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.Sprite.Acts.SetY,
		C3.Plugins.Sprite.Exps.Y,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Sprite.Cnds.CompareY,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.Mouse.Cnds.OnObjectClicked,
		C3.Plugins.Sprite.Acts.SetAnimFrame,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.SubVar,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.System.Cnds.CompareVar,
		C3.Plugins.System.Acts.GoToLayout
	];
};
self.C3_JsPropNameTable = [
	{background: 0},
	{angry_duck: 0},
	{bomb: 0},
	{bush2: 0},
	{Mouse: 0},
	{life: 0},
	{score: 0},
	{gameOver: 0},
	{LAUGHINGDUCK: 0},
	{tips: 0},
	{gameName: 0},
	{rules: 0},
	{playButton: 0}
];

self.InstanceType = {
	background: class extends self.ISpriteInstance {},
	angry_duck: class extends self.ISpriteInstance {},
	bomb: class extends self.ISpriteInstance {},
	bush2: class extends self.ISpriteInstance {},
	Mouse: class extends self.IInstance {},
	life: class extends self.ITextInstance {},
	score: class extends self.ITextInstance {},
	gameOver: class extends self.ITextInstance {},
	LAUGHINGDUCK: class extends self.ISpriteInstance {},
	tips: class extends self.ITextInstance {},
	gameName: class extends self.ITextInstance {},
	rules: class extends self.ITextInstance {},
	playButton: class extends self.ISpriteInstance {}
}