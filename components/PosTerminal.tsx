import React, { useState } from 'react';
import { MOCK_ASSETS } from '../constants';
import { Icon } from './Icon';

const NumpadButton: React.FC<{ value: string; onClick: (v: string) => void; className?: string; children?: React.ReactNode }> = ({ value, onClick, className, children }) => (
    <button onClick={() => onClick(value)} className={`bg-brand-light hover:bg-brand-accent/50 text-white text-3xl font-light rounded-lg h-20 transition-colors duration-200 ${className}`}>
        {children || value}
    </button>
);

const PosTerminal: React.FC = () => {
    const [amount, setAmount] = useState('0');
    const [selectedCrypto, setSelectedCrypto] = useState(MOCK_ASSETS[0].symbol);
    const [showQr, setShowQr] = useState(false);

    const handleNumpadClick = (value: string) => {
        if (showQr) return;
        if (value === 'del') {
            setAmount(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
        } else if (value === '.') {
            if (!amount.includes('.')) {
                setAmount(prev => prev + '.');
            }
        } else {
            setAmount(prev => (prev === '0' && value !== '.') ? value : prev + value);
        }
    };

    const handleClear = () => {
        setAmount('0');
        setShowQr(false);
    };

    const handleCharge = () => {
        if (parseFloat(amount) > 0) {
            setShowQr(true);
        }
    };

    const selectedAsset = MOCK_ASSETS.find(a => a.symbol === selectedCrypto);
    const cryptoAmount = selectedAsset ? (parseFloat(amount) / (selectedAsset.usdValue / selectedAsset.balance)) : 0;

    return (
        <div className="flex items-center justify-center h-full">
            <div className="w-full max-w-md bg-brand-medium rounded-2xl shadow-2xl p-8">
                {showQr ? (
                    <div className="text-center flex flex-col items-center">
                        <h3 className="text-xl font-semibold text-white">Complete Payment</h3>
                        <p className="text-brand-text-secondary mb-4">Scan QR code with customer's wallet</p>
                        <div className="bg-white p-2 rounded-lg my-4">
                            <Icon name="qrcode" className="w-48 h-48 text-black" />
                        </div>
                        <p className="text-2xl font-bold font-mono text-white">{cryptoAmount.toFixed(6)} {selectedCrypto}</p>
                        <p className="text-lg text-brand-accent font-mono">${parseFloat(amount).toFixed(2)}</p>
                        <button onClick={handleClear} className="mt-8 w-full bg-brand-light hover:bg-brand-accent-dark text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200">
                            New Transaction
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="text-center mb-6">
                            <h2 className="text-5xl font-bold text-white font-mono tracking-tight">${parseFloat(amount).toFixed(2)}</h2>
                            <p className="text-lg text-brand-accent font-mono">≈ {cryptoAmount.toFixed(6)} {selectedCrypto}</p>
                        </div>

                        <div className="grid grid-cols-3 gap-2 mb-4">
                            <NumpadButton value="1" onClick={handleNumpadClick} />
                            <NumpadButton value="2" onClick={handleNumpadClick} />
                            <NumpadButton value="3" onClick={handleNumpadClick} />
                            <NumpadButton value="4" onClick={handleNumpadClick} />
                            <NumpadButton value="5" onClick={handleNumpadClick} />
                            <NumpadButton value="6" onClick={handleNumpadClick} />
                            <NumpadButton value="7" onClick={handleNumpadClick} />
                            <NumpadButton value="8" onClick={handleNumpadClick} />
                            <NumpadButton value="9" onClick={handleNumpadClick} />
                            <NumpadButton value="." onClick={handleNumpadClick} />
                            <NumpadButton value="0" onClick={handleNumpadClick} />
                            <NumpadButton value="del" onClick={handleNumpadClick} className="text-xl">DEL</NumpadButton>
                        </div>
                        
                        <div className="flex space-x-2">
                             <select 
                                value={selectedCrypto} 
                                onChange={(e) => setSelectedCrypto(e.target.value)}
                                className="flex-grow bg-brand-light border-none text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent appearance-none text-center">
                                {MOCK_ASSETS.map(asset => (
                                    <option key={asset.symbol} value={asset.symbol}>{asset.symbol}</option>
                                ))}
                            </select>
                            <button onClick={handleCharge} className="flex-grow bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200">
                                Charge
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default PosTerminal;