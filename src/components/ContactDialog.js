import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Typography,
    Box,
    IconButton,
    InputAdornment
} from '@mui/material';
import { Close as CloseIcon, WhatsApp as WhatsAppIcon } from '@mui/icons-material';

const countries = [
    { code: '+92', label: 'PK' },
    { code: '+1', label: 'US' },
    { code: '+44', label: 'UK' },
    { code: '+91', label: 'IN' },
    { code: '+971', label: 'AE' },
    { code: '+966', label: 'SA' },
    { code: '+1', label: 'CA' },
    { code: '+61', label: 'AU' },
    { code: '+49', label: 'DE' },
    { code: '+33', label: 'FR' },
];

const ContactDialog = ({ open, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        countryCode: '+92',
        phone: '',
        category: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        const { name, email, countryCode, phone, category, message } = formData;

        // Construct the WhatsApp message with secure encoding
        const messageText = `*New Inquiry from KraftKonnect*\n\n` +
            `*Name:* ${name}\n` +
            `*Email:* ${email}\n` +
            `*Phone:* ${countryCode} ${phone}\n` +
            `*Category:* ${category}\n` +
            `*Message:* ${message}`;

        // Encode the entire text component to handle special characters correctly
        const encodedText = encodeURIComponent(messageText);

        // WhatsApp URL (International format)
        // Using wa.me standard link which handles both web and mobile app redirection reliably
        const whatsappUrl = `https://wa.me/923120545375?text=${encodedText}`;

        window.open(whatsappUrl, '_blank');
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    p: 2
                }
            }}
        >
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
                <Typography variant="h5" component="div" sx={{ fontWeight: 800, fontFamily: '"Playfair Display", serif', color: '#6D4C41' }}>
                    Contact Us
                </Typography>
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Have a question, found a glitch, or just want to explore possibilities? Fill out the form below and we'll connect with you directly on WhatsApp.
                </Typography>

                <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mt: 1 }}>
                    <TextField
                        label="Your Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        fullWidth
                        variant="outlined"
                        size="small"
                        required
                    />
                    <TextField
                        label="Email Address"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        fullWidth
                        variant="outlined"
                        size="small"
                        type="email"
                        required
                    />

                    {/* Phone Number Section */}
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <TextField
                            select
                            label="Code"
                            name="countryCode"
                            value={formData.countryCode}
                            onChange={handleChange}
                            variant="outlined"
                            size="small"
                            sx={{ width: 140, flexShrink: 0 }}
                            SelectProps={{
                                renderValue: (value) => {
                                    const country = countries.find(c => c.code === value);
                                    return (
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <img
                                                src={`https://flagcdn.com/w40/${country?.label.toLowerCase()}.png`}
                                                alt={country?.label}
                                                style={{ width: 20, height: 15, marginRight: 8, display: 'block' }}
                                            />
                                            {value}
                                        </Box>
                                    );
                                }
                            }}
                        >
                            {countries.map((option) => (
                                <MenuItem key={option.code} value={option.code}>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <img
                                            src={`https://flagcdn.com/w40/${option.label.toLowerCase()}.png`}
                                            alt={option.label}
                                            style={{ width: 20, height: 15, marginRight: 8, display: 'block' }}
                                        />
                                        <Typography variant="body2">{option.label} ({option.code})</Typography>
                                    </Box>
                                </MenuItem>
                            ))}
                        </TextField>
                        <TextField
                            label="Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            fullWidth
                            variant="outlined"
                            size="small"
                            type="tel"
                            required
                            placeholder="300 1234567"
                        />
                    </Box>

                    <FormControl fullWidth size="small">
                        <InputLabel>Inquiry Category</InputLabel>
                        <Select
                            label="Inquiry Category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <MenuItem value="General Inquiry">General Inquiry</MenuItem>
                            <MenuItem value="Platform Glitch/Bug">Platform Glitch/Bug</MenuItem>
                            <MenuItem value="Partnership/Suggestion">Partnership / Suggestion</MenuItem>
                            <MenuItem value="Order Support">Order Support</MenuItem>
                            <MenuItem value="Other">Other</MenuItem>
                        </Select>
                    </FormControl>
                    <TextField
                        label="Message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        fullWidth
                        multiline
                        rows={4}
                        variant="outlined"
                        placeholder="Tell us more about your inquiry..."
                        required
                    />
                </Box>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button onClick={onClose} sx={{ color: 'text.secondary', fontWeight: 'bold' }}>
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!formData.name || !formData.email || !formData.category || !formData.message || !formData.phone}
                    startIcon={<WhatsAppIcon />}
                    sx={{
                        bgcolor: '#25D366', // WhatsApp Green
                        color: 'white',
                        fontWeight: 'bold',
                        textTransform: 'none',
                        px: 3,
                        '&:hover': { bgcolor: '#128C7E' }
                    }}
                >
                    Send WhatsApp
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ContactDialog;
