import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './TerminalContact.css';

const TerminalContact = () => {
    const [step, setStep] = useState('name'); // name, verifying, email, suggestion, sending, complete
    const [history, setHistory] = useState([]);
    const [currentInput, setCurrentInput] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const inputRef = useRef(null);
    const bottomRef = useRef(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (history.length === 0) return;
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [history, step]);

    // Auto-focus input
    useEffect(() => {
        if (history.length === 0) return;
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, [step, history]);

    const handleKeyDown = async (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (!currentInput.trim()) return;

            const value = currentInput;
            setCurrentInput('');

            // Add command to history
            const promptLabel = step === 'name' ? 'Enter Name:' : step === 'email' ? 'Enter Email:' : 'Enter Suggestion:';
            setHistory(prev => [...prev, { label: promptLabel, value: value }]);

            if (step === 'name') {
                setFormData(prev => ({ ...prev, name: value }));
                setStep('verifying');

                // Simulate verification delay
                setTimeout(() => {
                    setHistory(prev => [...prev, { type: 'output', value: `> Verifying identity for ${value}...` }]);
                    setTimeout(() => {
                        setHistory(prev => [...prev, { type: 'output', value: '> Identity confirmed.' }]);
                        setStep('email');
                    }, 800);
                }, 400);

            } else if (step === 'email') {
                setFormData(prev => ({ ...prev, email: value }));
                setStep('suggestion');

            } else if (step === 'suggestion') {
                setFormData(prev => ({ ...prev, message: value }));
                setStep('sending');

                setHistory(prev => [...prev, { type: 'output', value: '> Encrypting message packet...' }]);

                // Prepare form data for Web3Forms
                const payload = {
                    access_key: "6aa652c0-9140-40fb-84bb-fdc02c9f5e31", // Applied provided key
                    name: formData.name,
                    email: formData.email,
                    message: value,
                    subject: `New Contact from Portfolio: ${formData.name}`,
                    from_name: "Portfolio Terminal"
                };

                try {
                    const response = await fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify(payload)
                    });

                    const result = await response.json();

                    if (result.success) {
                        setHistory(prev => [...prev, { type: 'success', value: '> Transmission successful. Message sent to Lijith.' }]);
                    } else {
                        setHistory(prev => [...prev, { type: 'output', value: '> Transmission failed. Please contact via WhatsApp/Email.' }]);
                    }
                } catch (error) {
                    console.error('Email error:', error);
                    setHistory(prev => [...prev, { type: 'output', value: '> Error: Uplink unavailable. Connection timed out.' }]);
                }

                setHistory(prev => [...prev, { type: 'output', value: '> Session terminated.' }]);
                setStep('complete');
            }
        }
    };

    const resetTerminal = () => {
        setHistory([]);
        setStep('name');
        setFormData({ name: '', email: '', message: '' });
        setCurrentInput('');
    };

    return (
        <section className="terminal-section">
            <div className="terminal-container">
                <motion.div
                    className="terminal-window"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="terminal-header">
                        <div className="terminal-buttons">
                            <span className="window-btn close" onClick={resetTerminal}></span>
                            <span className="window-btn minimize"></span>
                            <span className="window-btn maximize"></span>
                        </div>
                        <div className="terminal-title">user@Lijith-Portfolio: ~/contact</div>
                    </div>

                    <div className="terminal-body" onClick={() => inputRef.current && inputRef.current.focus()}>
                        <div className="terminal-line">
                            <span className="prompt-user">user</span>
                            <span className="prompt-at">@</span>
                            <span className="prompt-host">Lijith-Portfolio</span>
                            <span className="prompt-sign">:</span>
                            <span className="prompt-path">~/contact</span>
                            <span className="prompt-sign">$</span>
                            <span className="cmd-text"> ./send_message.sh</span>
                        </div>

                        <div className="output-message">
                            Initializing secure connection...<br />
                            Connection established.<br />
                        </div>

                        {/* History Lines */}
                        {history.map((line, index) => (
                            <div key={index} className="terminal-line history-line" style={{ marginBottom: line.type ? '8px' : '0' }}>
                                {line.type === 'output' ? (
                                    <span className="output-text" style={{ color: '#fbbf24' }}>{line.value}</span>
                                ) : line.type === 'success' ? (
                                    <span className="success-text" style={{ color: '#4ade80' }}>{line.value}</span>
                                ) : (
                                    <>
                                        <span className="prompt-query" style={{ color: '#27c93f', marginRight: '10px' }}>?</span>
                                        <span className="prompt-label" style={{ minWidth: 'auto', marginRight: '10px' }}>{line.label}</span>
                                        <span className="history-value" style={{ color: '#e5e7eb' }}>{line.value}</span>
                                    </>
                                )}
                            </div>
                        ))}

                        {/* Active Input Line */}
                        {(step === 'name' || step === 'email' || step === 'suggestion') && (
                            <div className="form-line">
                                <span className="prompt-query" style={{ color: '#27c93f', marginRight: '10px', fontWeight: 'bold' }}>?</span>
                                <span className="prompt-label" style={{ minWidth: 'auto', marginRight: '10px', color: '#e5e7eb' }}>
                                    {step === 'name' && 'Enter Name:'}
                                    {step === 'email' && 'Enter Email:'}
                                    {step === 'suggestion' && 'Suggestion:'}
                                </span>
                                <input
                                    ref={inputRef}
                                    type={step === 'email' ? 'email' : 'text'}
                                    value={currentInput}
                                    onChange={(e) => setCurrentInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    className="terminal-input"
                                    autoComplete="off"
                                />
                                <span className="cursor-blink"></span>
                            </div>
                        )}

                        {/* Completion Message */}
                        {step === 'complete' && (
                            <div className="terminal-line" style={{ marginTop: '20px' }}>
                                <span className="output-text" style={{ color: '#9ca3af' }}>
                                    Press the red button (top left) to restart session.
                                </span>
                            </div>
                        )}

                        <div ref={bottomRef} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TerminalContact;
