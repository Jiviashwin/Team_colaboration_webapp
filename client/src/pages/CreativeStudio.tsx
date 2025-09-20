import React, { useState } from 'react';
import {
  Pen,
  Square,
  Circle,
  Type,
  Palette,
  Download,
  Save,
  Undo,
  Redo,
  Layers,
  MessageCircle,
  Users,
} from 'lucide-react';

const tools = [
  { id: 'pen', name: 'Pen', icon: Pen },
  { id: 'square', name: 'Rectangle', icon: Square },
  { id: 'circle', name: 'Circle', icon: Circle },
  { id: 'text', name: 'Text', icon: Type },
];

const colors = [
  '#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF',
  '#FFA500', '#800080', '#FFC0CB', '#A52A2A', '#808080', '#FFFFFF'
];

export default function CreativeStudio() {
  const [activeTool, setActiveTool] = useState('pen');
  const [activeColor, setActiveColor] = useState('#000000');
  const [showComments, setShowComments] = useState(false);

  const collaborators = [
    { id: '1', name: 'Sarah', color: '#FF0000', cursor: { x: 150, y: 200 } },
    { id: '2', name: 'Mike', color: '#00FF00', cursor: { x: 300, y: 150 } },
  ];

  return (
    <div className="flex h-full">
      {/* Toolbar */}
      <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-4">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setActiveTool(tool.id)}
            className={`p-3 rounded-lg transition-colors ${
              activeTool === tool.id
                ? 'bg-gradient-to-br from-purple-600 to-teal-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
            title={tool.name}
          >
            <tool.icon className="w-5 h-5" />
          </button>
        ))}
        
        <div className="w-full h-px bg-gray-200 my-4" />
        
        <button
          className="p-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          title="Color Palette"
        >
          <Palette className="w-5 h-5" />
        </button>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-lg font-semibold text-gray-900">Untitled Design</h1>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Undo className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Redo className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Collaborators */}
            <div className="flex items-center -space-x-2">
              {collaborators.map((collaborator) => (
                <div
                  key={collaborator.id}
                  className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold"
                  style={{ backgroundColor: collaborator.color }}
                >
                  {collaborator.name[0]}
                </div>
              ))}
              <button className="w-8 h-8 rounded-full border-2 border-gray-200 bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Users className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg flex items-center">
                <Save className="w-4 h-4 mr-2" />
                Save
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-teal-500 text-white rounded-lg hover:shadow-lg transition-all duration-200 flex items-center">
                <Download className="w-4 h-4 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 bg-gray-100 p-8">
          <div className="relative bg-white rounded-lg shadow-lg mx-auto" style={{ width: '800px', height: '600px' }}>
            {/* Canvas Content */}
            <div className="w-full h-full relative overflow-hidden rounded-lg">
              {/* Placeholder content */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <Palette className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium">Start creating your design</p>
                  <p className="text-sm">Select a tool from the left to begin</p>
                </div>
              </div>
              
              {/* Collaborator cursors */}
              {collaborators.map((collaborator) => (
                <div
                  key={collaborator.id}
                  className="absolute pointer-events-none"
                  style={{
                    left: collaborator.cursor.x,
                    top: collaborator.cursor.y,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div className="flex items-center">
                    <div
                      className="w-4 h-4 rounded-full border-2 border-white shadow-lg"
                      style={{ backgroundColor: collaborator.color }}
                    />
                    <span
                      className="ml-2 px-2 py-1 text-xs font-medium text-white rounded shadow-lg"
                      style={{ backgroundColor: collaborator.color }}
                    >
                      {collaborator.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Color Palette */}
      <div className="w-16 bg-white border-l border-gray-200 flex flex-col items-center py-4">
        <div className="grid grid-cols-1 gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setActiveColor(color)}
              className={`w-8 h-8 rounded border-2 transition-all ${
                activeColor === color ? 'border-gray-800 scale-110' : 'border-gray-200'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        
        <div className="w-full h-px bg-gray-200 my-4" />
        
        <button
          onClick={() => setShowComments(!showComments)}
          className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          title="Comments"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
        
        <button
          className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          title="Layers"
        >
          <Layers className="w-5 h-5" />
        </button>
      </div>

      {/* Comments Sidebar */}
      {showComments && (
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Comments</h3>
          </div>
          <div className="flex-1 p-4">
            <div className="text-center text-gray-500 mt-8">
              <MessageCircle className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No comments yet</p>
              <p className="text-sm">Click anywhere on the canvas to add a comment</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}