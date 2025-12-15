import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function GrafikMeteringStatic() {
    const user = usePage().props.auth.user;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('Main');

    // State untuk form data
    const [formData, setFormData] = useState({
        channelSiaran: '',
        frequencyCarrier: '',
        forwardPower: '',
        reflectPower: '',
        snr: '',
        im: '',
        exciterA: '',
        exciterAOutput: '',
        exciterAAGC: '',
        exciterB: '',
        exciterBOutput: '',
        exciterBAGC: '',
        waterflow: '',
        wfBPF: '',
        temp: '',
        // HPA1 fields
        hpa1_powerSupply: '',
        hpa1_forward: '',
        hpa1_reflect: '',
        hpa1_current: '',
        hpa1_voltage: '',
        hpa1_temp: '',
        // HPA2 fields
        hpa2_powerSupply: '',
        hpa2_forward: '',
        hpa2_reflect: '',
        hpa2_current: '',
        hpa2_voltage: '',
        hpa2_temp: '',
        // HPA3 fields
        hpa3_powerSupply: '',
        hpa3_forward: '',
        hpa3_reflect: '',
        hpa3_current: '',
        hpa3_voltage: '',
        hpa3_temp: '',
        // HPA4 fields
        hpa4_powerSupply: '',
        hpa4_forward: '',
        hpa4_reflect: '',
        hpa4_current: '',
        hpa4_voltage: '',
        hpa4_temp: '',
        // HPA5 fields
        hpa5_powerSupply: '',
        hpa5_forward: '',
        hpa5_reflect: '',
        hpa5_current: '',
        hpa5_voltage: '',
        hpa5_temp: '',
        // HPA6 fields
        hpa6_powerSupply: '',
        hpa6_forward: '',
        hpa6_reflect: '',
        hpa6_current: '',
        hpa6_voltage: '',
        hpa6_temp: '',
        // HPA7 fields
        hpa7_powerSupply: '',
        hpa7_forward: '',
        hpa7_reflect: '',
        hpa7_current: '',
        hpa7_voltage: '',
        hpa7_temp: '',
        // HPA8 fields
        hpa8_powerSupply: '',
        hpa8_forward: '',
        hpa8_reflect: '',
        hpa8_current: '',
        hpa8_voltage: '',
        hpa8_temp: '',
        // HPA9 fields
        hpa9_powerSupply: '',
        hpa9_forward: '',
        hpa9_reflect: '',
        hpa9_current: '',
        hpa9_voltage: '',
        hpa9_temp: '',
        // Content fields
        content_text: '',
    });

    const tabs = ['Main', 'HPA1-2', 'HPA3-4', 'HPA5-6', 'HPA7-8', 'HPA9', 'Content'];

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        console.log('Saving data:', formData);
        // TODO: Implement save logic here
        setIsModalOpen(false);
    };

    const handleClose = () => {
        setIsModalOpen(false);
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Grafik Metering NEC 10,9KW (Digital) <span className="font-normal text-gray-600">Site {user.site}</span>
                </h2>
            }
        >
            <div className="p-4 space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <select className="rounded border-gray-300 text-sm">
                            <option value="today">Today</option>
                        </select>
                        <input type="text" value="16 July 2025" readOnly className="rounded border-gray-300 text-sm" />
                        <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Check</button>
                        <button className="rounded bg-green-600 px-3 py-2 text-white text-sm hover:bg-green-700">Input Content</button>
                        <button className="rounded bg-red-600 px-3 py-2 text-white text-sm hover:bg-red-700">History</button>
                        <button 
                            onClick={() => setIsModalOpen(true)}
                            className="rounded bg-blue-700 px-3 py-2 text-white text-sm hover:bg-blue-800"
                        >
                            Edit Update Metering
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
                        {/* Modal Header with Tabs */}
                        <div className="border-b">
                            <div className="flex items-center overflow-x-auto">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-6 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                                            activeTab === tab
                                                ? 'border-blue-600 text-blue-600'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Modal Body */}
                        <div className="flex-1 overflow-y-auto p-6">
                            {/* Main Tab */}
                            {activeTab === 'Main' && (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Channel Siaran</label>
                                        <input
                                            type="text"
                                            value={formData.channelSiaran}
                                            onChange={(e) => handleInputChange('channelSiaran', e.target.value)}
                                            className="w-full rounded border-gray-300"
                                            placeholder="Enter channel siaran"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Frequency Carrier (MHz)</label>
                                        <input
                                            type="text"
                                            value={formData.frequencyCarrier}
                                            onChange={(e) => handleInputChange('frequencyCarrier', e.target.value)}
                                            className="w-full rounded border-gray-300"
                                            placeholder="Enter frequency"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Forward (kWatt)</label>
                                            <input
                                                type="text"
                                                value={formData.forwardPower}
                                                onChange={(e) => handleInputChange('forwardPower', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                                placeholder="Forward"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Reflect (Watt)</label>
                                            <input
                                                type="text"
                                                value={formData.reflectPower}
                                                onChange={(e) => handleInputChange('reflectPower', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                                placeholder="Reflect"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">SNR (dB)</label>
                                            <input
                                                type="text"
                                                value={formData.snr}
                                                onChange={(e) => handleInputChange('snr', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                                placeholder="SNR"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">IM (dB)</label>
                                            <input
                                                type="text"
                                                value={formData.im}
                                                onChange={(e) => handleInputChange('im', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                                placeholder="IM"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t">
                                        <h3 className="text-md font-semibold text-gray-700 mb-3">Exciter A</h3>
                                        <div className="space-y-3">
                                            <select
                                                value={formData.exciterA}
                                                onChange={(e) => handleInputChange('exciterA', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                            >
                                                <option value="">Select Exciter A</option>
                                                <option value="exciter1">Exciter 1</option>
                                                <option value="exciter2">Exciter 2</option>
                                            </select>
                                            <div className="grid grid-cols-2 gap-4">
                                                <input
                                                    type="text"
                                                    value={formData.exciterAOutput}
                                                    onChange={(e) => handleInputChange('exciterAOutput', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                    placeholder="Output (Watt)"
                                                />
                                                <input
                                                    type="text"
                                                    value={formData.exciterAAGC}
                                                    onChange={(e) => handleInputChange('exciterAAGC', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                    placeholder="AGC (Watt)"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t">
                                        <h3 className="text-md font-semibold text-gray-700 mb-3">Exciter B</h3>
                                        <div className="space-y-3">
                                            <select
                                                value={formData.exciterB}
                                                onChange={(e) => handleInputChange('exciterB', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                            >
                                                <option value="">Select Exciter B</option>
                                                <option value="exciter1">Exciter 1</option>
                                                <option value="exciter2">Exciter 2</option>
                                            </select>
                                            <div className="grid grid-cols-2 gap-4">
                                                <input
                                                    type="text"
                                                    value={formData.exciterBOutput}
                                                    onChange={(e) => handleInputChange('exciterBOutput', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                    placeholder="Output (Watt)"
                                                />
                                                <input
                                                    type="text"
                                                    value={formData.exciterBAGC}
                                                    onChange={(e) => handleInputChange('exciterBAGC', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                    placeholder="AGC (Watt)"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t">
                                        <h3 className="text-md font-semibold text-gray-700 mb-3">Waterflow & Temperature</h3>
                                        <div className="grid grid-cols-3 gap-4">
                                            <input
                                                type="text"
                                                value={formData.waterflow}
                                                onChange={(e) => handleInputChange('waterflow', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                                placeholder="Waterflow (L/min)"
                                            />
                                            <input
                                                type="text"
                                                value={formData.wfBPF}
                                                onChange={(e) => handleInputChange('wfBPF', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                                placeholder="Wf. BPF (L/min)"
                                            />
                                            <input
                                                type="text"
                                                value={formData.temp}
                                                onChange={(e) => handleInputChange('temp', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                                placeholder="Temp (°C)"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* HPA1-2 Tab */}
                            {activeTab === 'HPA1-2' && (
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-700">HPA1 Configuration</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Power Supply</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa1_powerSupply}
                                                    onChange={(e) => handleInputChange('hpa1_2_powerSupply', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Forward (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa1_forward}
                                                    onChange={(e) => handleInputChange('hpa1_2_forward', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Reflect (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa1_reflect}
                                                    onChange={(e) => handleInputChange('hpa1_2_reflect', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Current (A)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa1_current}
                                                    onChange={(e) => handleInputChange('hpa1_2_current', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Voltage (V)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa1_voltage}
                                                    onChange={(e) => handleInputChange('hpa1_2_voltage', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa1_temp}
                                                    onChange={(e) => handleInputChange('hpa1_2_temp', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-700">HPA2 Configuration</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Power Supply</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa2_powerSupply}
                                                    onChange={(e) => handleInputChange('hpa1_2_powerSupply', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Forward (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa2_forward}
                                                    onChange={(e) => handleInputChange('hpa1_2_forward', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Reflect (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa2_reflect}
                                                    onChange={(e) => handleInputChange('hpa1_2_reflect', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Current (A)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa2_current}
                                                    onChange={(e) => handleInputChange('hpa1_2_current', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Voltage (V)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa2_voltage}
                                                    onChange={(e) => handleInputChange('hpa1_2_voltage', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa2_temp}
                                                    onChange={(e) => handleInputChange('hpa1_2_temp', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>
                                
                            )}

                            {/* HPA3-4 Tab */}
                            {activeTab === 'HPA3-4' && (
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-700">HPA3 Configuration</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Power Supply</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa3_powerSupply}
                                                    onChange={(e) => handleInputChange('hpa1_2_powerSupply', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Forward (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa3_forward}
                                                    onChange={(e) => handleInputChange('hpa1_2_forward', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Reflect (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa3_reflect}
                                                    onChange={(e) => handleInputChange('hpa1_2_reflect', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Current (A)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa3_current}
                                                    onChange={(e) => handleInputChange('hpa1_2_current', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Voltage (V)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa3_voltage}
                                                    onChange={(e) => handleInputChange('hpa1_2_voltage', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa3_temp}
                                                    onChange={(e) => handleInputChange('hpa1_2_temp', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-700">HPA4 Configuration</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Power Supply</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa4_powerSupply}
                                                    onChange={(e) => handleInputChange('hpa1_2_powerSupply', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Forward (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa4_forward}
                                                    onChange={(e) => handleInputChange('hpa1_2_forward', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Reflect (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa4_reflect}
                                                    onChange={(e) => handleInputChange('hpa1_2_reflect', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Current (A)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa4_current}
                                                    onChange={(e) => handleInputChange('hpa1_2_current', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Voltage (V)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa4_voltage}
                                                    onChange={(e) => handleInputChange('hpa1_2_voltage', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa4_temp}
                                                    onChange={(e) => handleInputChange('hpa1_2_temp', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>
                                
                            )}

                            {/* HPA5-6 Tab */}
                            {activeTab === 'HPA5-6' && (
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-700">HPA5 Configuration</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Power Supply</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa5_powerSupply}
                                                    onChange={(e) => handleInputChange('hpa1_2_powerSupply', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Forward (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa5_forward}
                                                    onChange={(e) => handleInputChange('hpa1_2_forward', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Reflect (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa5_reflect}
                                                    onChange={(e) => handleInputChange('hpa1_2_reflect', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Current (A)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa5_current}
                                                    onChange={(e) => handleInputChange('hpa1_2_current', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Voltage (V)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa5_voltage}
                                                    onChange={(e) => handleInputChange('hpa1_2_voltage', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa5_temp}
                                                    onChange={(e) => handleInputChange('hpa1_2_temp', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-700">HPA6 Configuration</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Power Supply</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa6_powerSupply}
                                                    onChange={(e) => handleInputChange('hpa1_2_powerSupply', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Forward (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa6_forward}
                                                    onChange={(e) => handleInputChange('hpa1_2_forward', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Reflect (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa6_reflect}
                                                    onChange={(e) => handleInputChange('hpa1_2_reflect', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Current (A)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa6_current}
                                                    onChange={(e) => handleInputChange('hpa1_2_current', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Voltage (V)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa6_voltage}
                                                    onChange={(e) => handleInputChange('hpa1_2_voltage', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa6_temp}
                                                    onChange={(e) => handleInputChange('hpa1_2_temp', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>
                                
                            )}

                            {/* HPA7-8 Tab */}
                            {activeTab === 'HPA7-8' && (
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-700">HPA7 Configuration</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Power Supply</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa7_powerSupply}
                                                    onChange={(e) => handleInputChange('hpa1_2_powerSupply', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Forward (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa7_forward}
                                                    onChange={(e) => handleInputChange('hpa1_2_forward', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Reflect (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa7_reflect}
                                                    onChange={(e) => handleInputChange('hpa1_2_reflect', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Current (A)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa7_current}
                                                    onChange={(e) => handleInputChange('hpa1_2_current', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Voltage (V)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa7_voltage}
                                                    onChange={(e) => handleInputChange('hpa1_2_voltage', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa7_temp}
                                                    onChange={(e) => handleInputChange('hpa1_2_temp', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-700">HPA8 Configuration</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Power Supply</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa8_powerSupply}
                                                    onChange={(e) => handleInputChange('hpa1_2_powerSupply', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Forward (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa8_forward}
                                                    onChange={(e) => handleInputChange('hpa1_2_forward', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Reflect (Watt)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa8_reflect}
                                                    onChange={(e) => handleInputChange('hpa1_2_reflect', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Current (A)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa8_current}
                                                    onChange={(e) => handleInputChange('hpa1_2_current', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Voltage (V)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa8_voltage}
                                                    onChange={(e) => handleInputChange('hpa1_2_voltage', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
                                                <input
                                                    type="text"
                                                    value={formData.hpa8_temp}
                                                    onChange={(e) => handleInputChange('hpa1_2_temp', e.target.value)}
                                                    className="w-full rounded border-gray-300"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>
                                
                            )}

                            {/* HPA9 Tab */}
                            {activeTab === 'HPA9' && (
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-gray-700">HPA9 Configuration</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Power Supply</label>
                                            <input
                                                type="text"
                                                value={formData.hpa9_powerSupply}
                                                onChange={(e) => handleInputChange('hpa9_powerSupply', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Forward (Watt)</label>
                                            <input
                                                type="text"
                                                value={formData.hpa9_forward}
                                                onChange={(e) => handleInputChange('hpa9_forward', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Reflect (Watt)</label>
                                            <input
                                                type="text"
                                                value={formData.hpa9_reflect}
                                                onChange={(e) => handleInputChange('hpa9_reflect', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Current (A)</label>
                                            <input
                                                type="text"
                                                value={formData.hpa9_current}
                                                onChange={(e) => handleInputChange('hpa9_current', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Voltage (V)</label>
                                            <input
                                                type="text"
                                                value={formData.hpa9_voltage}
                                                onChange={(e) => handleInputChange('hpa9_voltage', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
                                            <input
                                                type="text"
                                                value={formData.hpa9_temp}
                                                onChange={(e) => handleInputChange('hpa9_temp', e.target.value)}
                                                className="w-full rounded border-gray-300"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Content Tab */}
                            {activeTab === 'Content' && (
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-gray-700">Content Information</h3>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Notes / Additional Information</label>
                                        <textarea
                                            value={formData.content_text}
                                            onChange={(e) => handleInputChange('content_text', e.target.value)}
                                            rows={8}
                                            className="w-full rounded border-gray-300"
                                            placeholder="Enter additional notes or content here..."
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Modal Footer */}
                        <div className="border-t p-4 flex justify-end gap-3">
                            <button
                                onClick={handleClose}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50"
                            >
                                Close
                            </button>
                            <button
                                onClick={handleSave}
                                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
                            >
                                Update Data
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}